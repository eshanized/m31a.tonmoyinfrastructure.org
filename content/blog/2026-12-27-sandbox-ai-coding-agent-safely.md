---
title: "How to Sandbox an AI Coding Agent Without Guessing"
description: "A practical guide to sandboxing local AI coding agents with workspace trust, approval modes, AppContainer, Seatbelt, Docker, and fail-closed rules."
date: "2026-12-27"
author: "Eshan Roy"
category: "Security"
tags:
  - Security
  - Sandboxing
  - AppContainer
  - Seatbelt
  - Docker
  - AI Coding Agents
  - M31A
featured: false
draft: false
updated: "2026-12-27"
---

The biggest reason engineers hesitate to adopt a terminal AI coding agent is straightforward: giving an LLM shell access on a workstation that holds SSH keys, cloud credentials, and production repositories carries real risk.

Prompt instructions such as "do not delete important files" or "never read secrets" are helpful guidance, not security boundaries. A real boundary must sit **outside** the model in deterministic policy checks and operating-system enforcement.

This guide covers the layered containment model shipped in **M31A** (as of v2.7.0), how to choose the right approval mode and sandbox for each task, and where the guarantees stop.

## Think in five separate layers

No single control handles every risk. M31A separates containment into distinct layers so a mistake in one place does not automatically expose the host machine:

1. **Workspace trust:** A folder must be explicitly trusted before file and shell tools operate with workspace permissions.
2. **Approval mode:** Controls whether tool calls prompt, auto-apply edits, stay read-only, or run unattended.
3. **Policy rules and effective-call authorization:** Evaluates tool invocations after hooks run, not before.
4. **Fail-closed shell and network parsing:** Refuses to auto-approve unparseable shell commands and blocks private or loopback destinations during web retrieval.
5. **OS or container isolation:** Confines external processes with Windows AppContainer, macOS Seatbelt, Docker, Podman, or LXC.

You can explore each gate interactively on the [M31A Security & Execution Controls](/security) page.

## Choose the right approval mode for the task

Start with the least permissive mode that gets the job done:

| Mode | Behavior | Best suited for |
| --- | --- | --- |
| `default` | Prompts before actions requiring confirmation | Everyday work in active repositories |
| `plan` | Read-only planning and analysis (including `impact_analysis`) | Exploring unfamiliar codebases and auditing diffs |
| `auto_edit` | Applies file edits automatically; shell and sensitive actions follow policy rules | Well-scoped refactors with active Git tracking |
| `yolo` | Auto-approves all tool calls | Isolated sandboxes or disposable containers only |

In `plan` mode, path checks resolve from the project root and validate canonical paths (including symlink boundaries) before allowing access to the plans directory. Avoid running `yolo` directly on a host workstation with live credentials.

## Why fail-closed shell parsing matters

A subtle failure mode in coding-agent security happens when an automatic approval check tries to parse a shell command, fails to understand the syntax, and falls through to an empty command list that looks harmless.

In M31A v2.7.0, strict shell approval requires a positive, complete parse:

- Parser errors, missing executable details, incomplete pipeline coverage, and parser initialization failures are **never** automatically approved.
- Strict approval disables PowerShell-to-Bash fallback so a failed PowerShell parse cannot be reinterpreted under another grammar to slip past rules.
- Redirection, command substitution, opaque shell wrappers, interpreters, and mutating commands are not treated as read-only simply because the outer command looks benign.
- Authorization checks the final effective invocation **after** `BeforeTool` hooks execute, closing a time-of-check/time-of-use gap where a hook mutates a tool call.

Failing automatic approval does not crash your session — it routes the action back to explicit human confirmation instead of silently running a command the runtime could not parse.

## Protect host credentials and isolate runtime state

Even when you trust a repository, a stray shell command should not read your personal tokens. M31A's credential deny-list across Windows and Linux sandbox managers covers sensitive locations including `.git-credentials`, `.npmrc`, `.pypirc`, `.azure`, `.config/gh`, and `.config/gcloud`, alongside earlier SSH and shell credential protections covered in [M31A Shell Upgrade: PATH Discovery, Secure Credentials & External CLIs](/blog/2026-12-06-m31a-shell-environment-external-cli).

### Container sandboxes without losing session history

A common pitfall with Docker or Podman sandboxes is mounting a temporary directory over the entire home configuration directory — which protects host credentials, but wipes session transcripts, checkpoints, and search indexes when the container exits.

M31A separates those mounts:

- Sanitized configuration uses a temporary directory removed on exit.
- Persistent runtime state lives in `~/.m31a/sandbox-runtime` (mounted at `/home/node/.m31a-runtime` with `M31A_RUNTIME_DIR`).
- Explicit overrides must be absolute and cannot expose the host `~/.m31a` root where credentials live.

That lets you combine Git worktree isolation with container sandboxing and still resume sessions afterwards:

```bash
m31a --worktree --sandbox "Refactor the cache layer"

# After exiting the container, resume the same session
m31a --resume latest
```

### Windows AppContainer isolation

For native Windows execution with `networkAccess: false`, M31A runs external commands inside a capability-less Windows **AppContainer** profile paired with Firewall rules denying inbound, outbound, and loopback traffic for the process tree. Forbidden roots sever DACL inheritance so an Allow rule on a parent folder cannot leak access into a denied child directory.

Crucially, enforcement is **fail-closed**: if the AppContainer boundary cannot be established, M31A aborts launch rather than silently downgrading to weaker isolation.

## Isolate code execution and web retrieval

Autonomy bugs are not limited to shell commands. Two other surfaces deserve explicit boundaries:

- **CodeMode worker isolation:** As of v2.7.0, CodeMode inspection runs inside a dedicated worker thread with a scrubbed environment, restricted host-side RPC for filesystem access, and Node's permission model with no ambient grants. On deadline or abort, the host terminates the worker and waits for termination before settling.
- **WebFetch DNS and SSRF checks:** `web_fetch` validates final destinations with bounded, cancellation-aware DNS checks so unresolved, private, or loopback addresses fail closed. Optional Lightpanda rendering runs with `--block-private-networks`, `--obey-robots`, and telemetry disabled.
- **Telegram remote boundaries:** When you use [m31a remote](/tutorials/telegram-remote-assistant), gateway URL validation rejects non-HTTPS and private or loopback destinations, and source code and model API keys stay on your workstation.

## Check your own setup safely

Before giving an agent broad permissions on a real repository, run a quick baseline check:

- [ ] Keep `default` or `plan` mode until you have observed how the agent behaves on the repo.
- [ ] Run untrusted or experimental refactors with `--worktree --sandbox`.
- [ ] Verify you are running a current release with `SHA256SUMS.txt` checks (see [/install](/install)).
- [ ] Review TOML/JSON policy rules and lifecycle hooks before adding third-party extensions.
- [ ] Inspect the CycloneDX 1.6 SBOM and `THIRD_PARTY_NOTICES.md` published with [M31A v2.7.0](https://github.com/eshanized/M31A/releases/tag/v2.7.0) when auditing shipped dependencies.

## Honest security limits

Clear threat modeling means stating what a tool does **not** guarantee:

- With `M31A_SANDBOX=false`, task policy acts as defense-in-depth inside the runtime, not as an OS-level read-only filesystem mount.
- In Windows Low Integrity mode (network allowed), filesystem protection uses a deny-list rather than AppContainer's default-deny model.
- Under Windows `networkAccess: false`, a tool binary that the AppContainer package SID cannot read will fail to launch — that is expected fail-closed behavior.
- An SBOM and targeted regression fixes (including the 14 BlindCheck reproducers noted in [M31A v2.7.0](/blog/2026-12-26-m31a-v2-7-0-release)) improve transparency and close specific bugs, but they are not a blanket security certification.
- If you discover a suspected vulnerability, do not post exploits in a public issue — report it privately through [GitHub Security Advisories](https://github.com/eshanized/M31A/security/advisories/new) or review [SECURITY.md](https://github.com/eshanized/M31A/blob/master/SECURITY.md).

## Related guides

- [Security & Execution Controls](/security)
- [M31A v2.7.0: Stronger Execution Governance, Security, and Correctness](/blog/2026-12-26-m31a-v2-7-0-release)
- [Automate Code Reviews With a Headless Coding Agent](/blog/2026-12-27-headless-ai-coding-agent-ci-automation)
- [Choosing an Open-Source Terminal AI Coding Agent](/blog/2026-12-27-open-source-terminal-ai-coding-agent)
