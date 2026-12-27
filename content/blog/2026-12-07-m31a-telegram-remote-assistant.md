---
title: "M31A Remote Assistant: Controlling Your Local Coding Agent from Telegram"
seoTitle: "Controlling Your Local Coding Agent from Telegram"
description: "How M31A pairs a loopback gateway, the Agent Client Protocol (ACP), and user-owned Telegram clouds so you can start, approve, inspect, and cancel real coding tasks from your phone without moving execution off your workstation."
date: "2026-12-07"
author: "Eshan Roy"
category: "Engineering"
tags:
  - M31A
  - Telegram
  - ACP
  - Remote Execution
  - Security
  - WebSocket Relay
  - Developer Tooling
cover: "/blog/m31a-telegram-remote-assistant-illustration.webp"
coverAlt: "Minimalist isometric dark-mode illustration showing a mobile messaging client bridged across an encrypted lock tunnel to a local developer terminal workstation with an approval gate badge."
featured: false
draft: false
updated: "2026-12-07"
---

Software work rarely pauses cleanly when you step away from your desk. A long refactoring run, test stabilization pass, or multi-file audit may still need human decisions mid-flight: approving a shell command or file edit, switching tasks, inspecting progress, or cancelling a runaway prompt.

The obvious shortcut is to move the coding agent into a hosted cloud sandbox. That also creates immediate friction: your repositories, git state, local toolchains, environment variables, OS keychain credentials, and M31A security policies live on your workstation—not on someone else's server.

**M31A Remote Assistant** takes the opposite architecture. M31A keeps **all** codebase exploration, file editing, shell execution, git operations, sandboxing, approval policies, session persistence, and model-provider calls inside the existing local M31A runtime on your machine. Telegram acts strictly as a remote user interface—configured and owned by you, not hosted by an M31A SaaS proxy.

If you want to go straight to step-by-step commands, read the [complete M31A Remote Assistant tutorial](/tutorials/telegram-remote-assistant). This article explains how the pieces fit together and the engineering invariants behind every boundary.

![Minimalist isometric dark-mode illustration showing a mobile messaging client bridged across an encrypted lock tunnel to a local developer terminal workstation with an approval gate badge.](/blog/m31a-telegram-remote-assistant-illustration.webp "M31A Remote Assistant architecture and encrypted tunnel illustration")

## One agent runtime, not two engines

The primary architectural rule in M31A Remote Assistant is straightforward: never build a second LLM loop for Telegram.

Instead, the remote subsystem (`packages/cli/src/remote/`) wraps M31A's existing Agent Client Protocol (ACP) server (`m31a --acp`) using `@agentclientprotocol/sdk@0.16.1`. Whenever a prompt arrives from Telegram:

1. Telegram delivers the update to the user's cloud bot backend—either **Telegram Serverless (`tgcloud`)** or the **Self-Hosted Cloud Relay (`integrations/remote-cloud`)**.
2. The cloud backend authenticates the request against the local **M31A Remote Gateway** (`127.0.0.1:38470` by default, reached via HTTPS tunnel or outbound WebSocket).
3. The local gateway enqueues the task in `RemoteTaskManager`, ensuring durable state in `~/.m31a/remote/`.
4. `AcpClientAdapter` communicates over `ndJsonStream` stdio with a managed `m31a --acp` child process built on `M31aAgent`, `AcpSessionManager`, and `@m31a/core`.

~~~text
Telegram App (Private Chat Only)
        |
        v
User-Owned Bot Cloud (choose either backend):
  - Option A: Telegram Serverless (integrations/telegram-serverless + HTTPS tunnel)
  - Option B: Self-Hosted Relay   (integrations/remote-cloud over WSS /ws/tunnel)
        |
        v
M31A Remote Gateway (packages/cli/src/remote/, bound to 127.0.0.1:38470)
  - Pairing, bearer/tunnel auth, rate limiting, update_id idempotency
  - Canonical workspace allowlist, durable task queue, session mapping
  - Interactive ACP approval coordinator & batched Telegram notifier
        |
        v (ACP over stdio ndJsonStream)
M31A Core Runtime (m31a --acp)
  - Tools, policy engine, workspace trust, sandbox, providers, history
~~~

Keeping a single execution engine guarantees that approval policies, workspace trust checks, shell sanitization, and model-provider auth behave identically whether you type in the Ink TUI or tap commands in Telegram.

## Why users provide their own cloud backend

M31A does not run a shared multi-tenant proxy server holding user bot tokens, prompt transcripts, or workstation tunnel links. Every developer or team deploys their own bot under their own `@BotFather` token, choosing whichever topology fits their infrastructure:

| Deployment Model | Where Bot Handlers Run | Workstation Exposure Needed | Best Fit |
| --- | --- | --- | --- |
| **Telegram Serverless (`tgcloud`)** | Hosted on Telegram's Serverless runtime (`integrations/telegram-serverless`) | Public HTTPS endpoint (`cloudflared`, Tailscale Funnel, Caddy, or Nginx) forwarding to `127.0.0.1:38470` | Individual developers wanting zero server maintenance |
| **Self-Hosted Relay (`remote-cloud`)** | Your own VPS, Docker container, Fly.io, or Cloud Run (`integrations/remote-cloud`) | None—workstation opens an outbound WebSocket (`m31a remote connect`) | Teams or firewalled machines unable to run inbound tunnels |

To remove setup guesswork, `m31a remote setup` walks through secret generation, workspace registration, mode selection, Bot API token storage, optional automatic generation of `tgcloud/lib/config.js`, and first-time pairing in one command.

## Guided onboarding with `m31a remote setup`

Running `m31a remote setup` in any repository guides you step by step:

~~~bash
cd /path/to/your/project
m31a remote setup
~~~

Behind the scenes, the command handles four steps cleanly:

1. **Gateway Secret Generation:** Creates a 256-bit `gatewaySecret` in `KeychainRemoteSecretStore` (OS keychain with encrypted FileKeychain fallback) without leaking secrets into logs.
2. **Workspace Allowlist Registration:** Offers to register the current directory (`process.cwd()`) cleanly through canonical path resolution.
3. **Cloud Mode Configuration:** Lets you pick `serverless` (`tgcloud`) or `relay` (`integrations/remote-cloud`), validates `@BotFather` tokens or URLs (`https://` enforced for external gateways), detects installed tunnel binaries (`cloudflared`, `tailscale`, `caddy`, `nginx`), and can write `integrations/telegram-serverless/tgcloud/lib/config.js` directly with `0600` permissions.
4. **Pairing Challenge Generation:** Issues a single-use 128-bit pairing code stored only as a SHA-256 hash on disk.

You can also run `m31a remote setup` non-interactively in scripts or CI with `--mode`, `--bot-token`, `--public-url`, `--cloud-url`, `--tgcloud-dir`, and `--yes`.

## How ACP integration handles real-world edge cases

Connecting a remote chat client to `@agentclientprotocol/sdk@0.16.1` introduces three subtle concurrency and protocol challenges that `AcpClientAdapter` and `RemoteTaskManager` solve explicitly.

### 1. Restricting client capabilities to zero local leakage

During `connection.initialize(...)`, `AcpClientAdapter` deliberately passes `clientCapabilities: {}`—never claiming client-side `fs/read_text_file`, `fs/write_text_file`, or `terminal/*` handlers. All filesystem edits and shell commands remain inside M31A Core's own tool and sandbox pipeline on the workstation rather than delegating back over RPC.

### 2. Replaying saved sessions cleanly after gateway restarts

Gateway restarts or daemon crashes wipe volatile in-memory state, while M31A's own ACP session storage remains intact on disk. When a developer runs `/resume <session-id>` or continues an older session after restart:

- `RemoteTaskManager` inspects persisted session mappings in `~/.m31a/remote/sessions.json`.
- `AcpClientAdapter.ensureSessionLoaded(sessionId, workspacePath)` detects whether the ACP subprocess already loaded that session and, if not, calls `conn.loadSession(...)`.
- While `replayingSessions.has(sessionId)` is true during `loadSession`, historical `session/update` chunks replayed by the ACP server are suppressed from `onSessionUpdate` so Telegram does not spam the chat with old conversation output.

### 3. Serializing prompts per session

Inside M31A's `Session.prompt()`, starting a second concurrent turn on the same `sessionId` aborts the active `AbortController`. `RemoteTaskManager` maintains an `activeBySession` map alongside a global concurrency limit (`maxConcurrentTasks`, default `2`):

- Tasks targeting different sessions run concurrently up to `maxConcurrentTasks`.
- Tasks targeting a session with an active prompt stay `queued` in FIFO order and start only after the active turn finalizes.
- Model internal thoughts (`agent_thought_chunk`) are explicitly dropped so private reasoning traces are never streamed to Telegram messages.

## Interactive approvals, cancellation, and crash recovery

Autonomous coding work frequently reaches policy gates that require human approval before executing a tool.

When M31A Core asks `session/request_permission` over ACP:

1. `RemoteTaskManager` transitions the task from `running` to `waiting_approval` and delegates to `ApprovalManager`.
2. `TelegramNotifier` renders a human-readable message with operation type (`Execute`, `Edit`, etc.), canonicalized target summary, truncated diff/details, and two Telegram inline keyboard buttons carrying compact signed-looking IDs (`ap:a:<approvalId>` and `ap:r:<approvalId>`, within Telegram's 64-byte `callback_data` ceiling).
3. Tapping **Allow once** or **Reject** invokes `/v1/approvals/:approvalId`, which verifies `telegramUserId`, `chatId`, and expiration window (`DEFAULT_APPROVAL_TIMEOUT_MS = 5 minutes`) before resolving the pending ACP `RequestPermissionResponse` promise.
4. Any timeout, cancellation, or gateway shutdown **fails closed**: pending approvals resolve with `{ outcome: { outcome: 'cancelled' } }` and never grant implicit approval.

Task cancellation works cleanly across both queued and active states: cancelling a queued task splices it immediately before execution starts; cancelling an active task flips `execCtx.cancelled`, cancels any open `ApprovalManager` prompts for that task, sends ACP `session/cancel`, and edits the status message when finalized. If the ACP subprocess or gateway daemon crashes mid-task, startup recovery marks leftover `accepted`, `queued`, `running`, or `waiting_approval` tasks as `interrupted` while leaving completed history untouched.

## Security architecture and credential separation

M31A Remote Assistant separates four distinct secrets so compromising or rotating one layer never exposes another:

| Credential | Where Stored | Scope & Purpose |
| --- | --- | --- |
| **M31A Provider API Key** | Local OS env or M31A Keychain (`NVIDIA_API_KEY`, etc.) | Authenticates local M31A to NVIDIA NIM, Groq, or OpenRouter |
| **Telegram Bot API Token** | Local Keychain (`tgcloud` mode) OR cloud server env (`remote-cloud` mode) | Calls `api.telegram.org` `sendMessage` / `editMessageText` |
| **Gateway Bearer Secret** | Local Keychain (`gateway-auth-secret`) + user's `tgcloud/lib/config.js` | Authenticates HTTPS requests (`Authorization: Bearer`) into `127.0.0.1:38470` |
| **Serverless / Tunnel Secret** | `TGCLOUD_TOKEN` in user shell OR `relay-tunnel-secret` in local Keychain | Authorizes `tgcloud push` / `migrate` OR authenticates `/ws/tunnel` via SHA-256 TOFU hash |

Additional defense-in-depth invariants enforced across the HTTP, WebSocket, and bot layers:

- **Loopback bind by default:** `RemoteGatewayServer` binds strictly to `127.0.0.1:38470`, refusing unauthenticated requests on every route except `/v1/health`.
- **Single-use pairing:** `m31a remote pair` generates a 128-bit hex code stored only as a SHA-256 hash; pairing consumes the challenge immediately and checks codes with `timingSafeEqual`.
- **Private chat enforcement:** Both `telegram-serverless` and `remote-cloud` ignore bots and reject group/channel chats.
- **Canonical workspace allowlist:** Telegram clients pass only registered workspace IDs (never raw filesystem paths). The gateway validates paths at registration via `realpathSync` and fails closed on unregistered IDs, `..` traversal, or mismatched session workspaces.
- **Idempotency & rate limits:** Telegram retries with the same `update_id` (or `X-Idempotency-Key`) return cached status codes and bodies rather than executing duplicate prompts or duplicate approval decisions; inbound HTTP traffic is bounded by a sliding-window rate limiter (`120` requests per `60s` by default) and `256 KiB` body caps.
- **Outbound chat scoping in relay mode:** When the local gateway sends Telegram notifications through a self-hosted `remote-cloud` WebSocket tunnel, the server rejects any `chat_id` not paired to that exact `gatewayId` (`403 Forbidden`), preventing cross-user notification spoofing.
- **Secret redaction everywhere:** `redactRemoteSecrets` strips bearer tokens, `/bot<id>:<secret>` URLs, raw bot tokens, `nvapi-`, `sk-`, and `gsk_` keys before anything reaches logs, task errors, or Telegram messages.

## Output streaming when `patchStdio()` is active

One practical subtlety surfaced during live binary verification of `bundle/m31a.js`: M31A's CLI entrypoint initializes `patchStdio()` early in startup so libraries cannot corrupt the Ink terminal UI. For long-running foreground subcommands (`m31a remote connect` and `m31a remote start --foreground`), writing pairing links and status lines through plain `process.stdout.write` buffers them until exit. Routing remote CLI output through `@m31a/core`'s `writeToStdout` and `writeToStderr` bypasses that capture cleanly so users see live pairing URLs and connection status immediately.

## Honest operational boundaries

- **Your workstation must stay online:** M31A runs locally on your development machine. If the workstation sleeps, loses network connectivity, or stops its tunnel/gateway, Telegram reports clearly that the local gateway is unreachable rather than executing tasks in a cloud sandbox.
- **External bot & tunnel dependencies remain user-managed:** You still create your bot via `@BotFather` and operate either a Telegram Serverless deployment plus HTTPS tunnel (`cloudflared`, Tailscale Funnel, Caddy, or Nginx) or your own `integrations/remote-cloud` container host.
- **Live `api.telegram.org` tests stay external:** Automated Vitest coverage in the repository exercises ACP stdio streams, lock race conditions, rate limiting, crash recovery, CLI setup/daemon flows, HTTP gateway routes, `tgcloud` handlers, and multi-process WebSocket relay pairing cleanly offline with mocks and local processes; end-to-end network delivery through Telegram's live servers happens once you supply your own `@BotFather` token.

## Next steps

Follow the **[Complete M31A Remote Assistant Tutorial](/tutorials/telegram-remote-assistant)** for every command, file template, HTTP endpoint schema, Telegram slash command, and troubleshooting step—or start right in your terminal:

~~~bash
m31a remote setup
~~~
