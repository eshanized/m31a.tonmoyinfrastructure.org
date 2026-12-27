---
title: "M31A Shell Upgrade: PATH Discovery, Secure Credentials & External CLIs"
seoTitle: "Shell Upgrade: PATH, Credentials & External CLIs"
description: "How M31A discovers login-shell PATH, resolves tools consistently, and gates Git and SSH credentials while supporting popular external coding CLIs."
date: "2026-12-06"
author: "Eshan Roy"
category: "Engineering"
tags:
  - M31A
  - Shell Execution
  - Developer Tooling
  - Security
  - Git
  - SSH
  - CLI Integrations
  - Environment Discovery
  - Credential Isolation
cover: "/blog/m31a-shell-environment-security-illustration.webp"
coverAlt: "M31A terminal connected to external developer command-line tools and an approval-protected credentials vault, illustrating shell environment discovery and credential access boundaries."
featured: false
draft: false
updated: "2026-12-06"
---

A command can work perfectly in a terminal and still fail when launched by an application. The executable is installed, the user can run it from their interactive shell, and its configuration is present in the home directory. Yet a desktop-launched coding tool reports that the command cannot be found or cannot authenticate.

It is tempting to call every such failure a PATH problem. Sometimes it is. But the environment inherited by an application, the overrides supplied by its configuration, the environment prepared by the user's login shell, and the environment ultimately passed to a child process are not necessarily the same. Credentials add another layer: a coding tool should not make host Git helpers, SSH keys, or an SSH agent available to every command just because those resources exist.

This is the problem addressed by M31A [PR #142](https://github.com/eshanized/M31A/pull/142), now merged. The work improves the normal ShellTool execution path with login-shell PATH discovery, deliberate environment composition, executable resolution against the actual execution environment, approval-scoped Git and SSH credential access, and permission discovery for common external coding CLIs.

This is infrastructure work rather than a new chat feature. Most of it is invisible when everything is configured correctly. That is exactly why it matters: developers should not have to understand the internals of desktop launchers and shell startup files before they can use tools already installed on their machines.

![M31A terminal connected to external developer command-line tools and an approval-protected credentials vault, illustrating shell environment discovery and credential access boundaries.](/blog/m31a-shell-environment-security-illustration.webp "M31A shell environment and credential-access illustration")


## The shell is an integration boundary

M31A's shell tool executes commands in a project workspace: build tools, scripts, Git operations, package managers, and installed command-line applications. It is one of the principal points where M31A meets the developer's operating system.

Several distinct inputs meet at this boundary:

- The host process environment inherited when M31A starts.
- Environment overrides supplied through M31A configuration.
- The PATH established by the account's login shell.
- The sanitized environment prepared for the child process.
- Filesystem and network permissions granted to a command in a sandboxed run.

Treating these as one undifferentiated object creates subtle failures. A partial config can hide host variables. A desktop launcher can supply a different PATH from the terminal. A command can be located using one PATH and spawned with another. A credential helper can be present on the host even though a sandbox has not approved the configuration or socket it needs.

PR #142 treats these concerns as parts of one execution flow. It does not replace the shell, bundle third-party tools, or create a separate integration framework for every CLI. It makes the existing path more deliberate about environment discovery, permission requests, and process construction.

## Configuration overrides should not erase the host environment

A configuration environment is often a set of overrides, not a complete replacement for the process environment. A user may configure one project-specific value while expecting ordinary host values such as PATH, SHELL, HOME, or SSH_AUTH_SOCK to remain available. Replacing the inherited environment with that partial set can remove values the user never intended to unset.

M31A now composes the host environment with configuration overrides:

~~~ts
return { ...inherited, ...overrides };
~~~

The order is intentional: a configured value wins when a key exists in both places, while values not mentioned by the config remain inherited. This gives shell selection, PATH resolution, and credential-policy evaluation a consistent candidate environment.

It does not mean every inherited variable is passed to every child process. Environment composition and authorization are separate responsibilities. The execution service still sanitizes the environment and explicitly controls sensitive Git and SSH variables. The merge preserves the values M31A needs to make decisions; later stages determine which values are appropriate for the command being run.

That distinction is fundamental. A reliable shell needs to understand the environment the user intended, but a secure shell should not treat host availability as blanket permission for every sandboxed process.

## Discovering the login-shell PATH

On Unix-like systems, applications started from a graphical desktop do not always inherit the same PATH as a terminal session. A desktop environment may launch an application before shell startup files add language runtimes, package-manager directories, or locally installed binaries. A developer can therefore run a CLI in a terminal and receive “command not found” when invoking it through the application.

M31A now has a dedicated shell-environment resolver for this situation. It chooses the account shell in this order:

1. A non-empty SHELL value from the supplied environment.
2. The account's configured login shell, when the operating-system lookup is available.
3. A platform fallback: Zsh on macOS and Bash on other supported POSIX platforms.

The resolver starts that shell as a login shell and asks it to print a uniquely marked PATH value. Bash, Zsh, and Fish receive interactive login-shell flags; other POSIX shells use the generic login-shell invocation. Fish needs its own expression for joining the PATH list, so the probe uses a shell-specific command for it.

The marker matters because startup files can print banners, diagnostics, or arbitrary text. M31A does not interpret all startup output as environment data. It searches for the M31A marker and extracts only the PATH value that follows it, using the last marker and reading through the end of that line.

This is intentionally narrow. Variables newly defined by a profile are not copied into the execution environment. Aliases and shell functions are not exported. The feature does not attempt to reproduce an entire interactive shell session inside M31A; it discovers the executable search path and leaves the remaining environment policy to the existing execution pipeline.

The probe is bounded as well. It has a five-second default timeout, limits captured output, and handles spawn failures, missing standard output, process errors, and output without a valid marker. If discovery fails, the resolver retains the inherited PATH rather than blocking indefinitely or inventing a value. Windows skips this POSIX login-shell probe and keeps the supplied PATH. M31A_SKIP_LOGIN_SHELL_PATH=1 provides an explicit opt-out.

## Keep both PATH sources, then resolve against the result

The discovered PATH is preferred, but it does not replace the application's PATH. M31A places login-shell entries first, then appends entries from the inherited environment. Duplicate entries are removed and empty components are omitted. On POSIX systems, an empty PATH component can represent the current working directory, so preserving it without a clear reason would make executable lookup less predictable.

This arrangement provides two useful properties: tools installed through shell configuration can be found, and directories supplied by the application launcher remain available as a fallback. If the login-shell probe fails or returns no usable value, the inherited PATH remains usable.

The resolver also avoids repeating the same probe unnecessarily. Its cache key is derived from the platform, selected shell path, and a sorted snapshot of the supplied environment. That snapshot is hashed with SHA-256, so a change to any environment input produces a different key. The cache is bounded to sixteen entries and refreshes entries when they are reused, providing least-recently-used eviction. Equivalent requests can share an in-flight probe result.

This is not a persistent database of shell configuration. It is a small process-local cache with a strict upper bound. Its purpose is to avoid repeated shell startup work while ensuring that a materially different environment does not reuse an old PATH result.

There was another important consistency issue to fix: executable lookup must use the same PATH as the spawned process. The shell execution service now passes the resolved PATH explicitly into executable resolution rather than making the resolver consult process.env behind the caller's back. The executable is therefore located using the environment prepared for that execution, not an unrelated global value.

The executable still has to exist, be executable, and be reachable under the sandbox's constraints. This change does not promise that every command will be found; it aligns lookup semantics with the actual process environment.

## External coding CLIs are ordinary shell programs

PR #142 expands permission discovery for several widely used developer CLIs:

| Command | Configuration and state areas considered |
| --- | --- |
| GitHub CLI (gh) | GitHub CLI config, XDG Git configuration, and Windows application-data location where applicable |
| Claude Code (claude) | Settings, account state, projects, file history, plans, tasks, and related runtime directories |
| Codex CLI (codex) | CODEX_HOME, or the default Codex home |
| Gemini CLI (gemini) | Settings, OAuth credential state, history, temporary state, extensions, and skills |
| OpenCode (opencode) | Config and data directories, including mutable application state |
| Aider (aider) | Configuration files, XDG config, optional cache, and an explicitly configured config file |

These are not bundled integrations. M31A does not install these programs, create their accounts, manage their provider settings, or turn them into built-in M31A agents. They remain independently installed command-line applications with their own configuration and behavior.

The change addresses a narrower problem: when a developer invokes one of these commands through M31A's ShellTool, the permission-discovery layer can identify common configuration and runtime paths the executable may need. It can include those paths in the existing sandbox-expansion request rather than letting the CLI fail because its normal state is inaccessible.

Where supported, the implementation respects environment overrides such as CODEX_HOME, CLAUDE_CONFIG_DIR, GEMINI_CLI_HOME, GH_CONFIG_DIR, XDG_CONFIG_HOME, XDG_DATA_HOME, OPENCODE_CONFIG_DIR, OPENCODE_DATA_DIR, and AIDER_CONFIG_FILE. Relative values are not accepted as absolute overrides by the path helper, avoiding accidental interpretation relative to an unexpected working directory.

The permissions differ by tool. Settings that can be treated as configuration are requested read-only where possible. Directories containing tokens, sessions, databases, project history, or mutable runtime state may need read-write access after approval. For example, Claude settings files are separated from its mutable state directories; Gemini settings are separated from OAuth and runtime state; and OpenCode config is distinct from its data directory. Codex's configured home is treated as mutable state because the CLI stores configuration, authentication, sessions, and other local state there.

The command list is explicit, not universal. It covers common executable names and known storage locations. It does not guarantee that every fork, renamed executable, future CLI version, or undocumented path layout will be recognized. These tools evolve independently, so the permission map must be maintained against actual behavior rather than treated as a permanent compatibility contract.

## Permission suggestions are not credential authorization

One of the most important architectural choices in this PR is that suggesting permissions and allowing credentials are separate decisions.

The proactive permission layer identifies likely configuration, cache, and state paths for a recognized command. Those paths can be shown to the user through M31A's existing sandbox-expansion flow. Approval is recorded through the existing mechanism.

At execution time, a dedicated policy module evaluates whether the command may use Git or SSH credential mechanisms. It considers parsed command roots and the permission sources available to the invocation: explicit additional permissions, permissions confirmed through proactive expansion, and saved command permissions. It does not grant credential access merely because an executable is recognized.

The policy also checks whether sandboxing is enabled and whether the relevant permission sources include network access. In a sandboxed run, network permission alone is not enough: the relevant credential configuration or SSH socket must also be covered by a filesystem grant. A read-write grant necessarily provides read access; a read grant does not imply write access.

Path comparison uses resolved paths and platform-appropriate semantics for POSIX paths, Windows drive paths, and UNC-style paths. It is not a simple string-prefix test. A grant for a directory should cover its descendants, but a similarly named sibling directory must not become authorized simply because its name begins with the same characters.

The policy deliberately rejects ambiguous grants. Permission for an individual private-key file is not silently converted into permission for the whole SSH directory. A relative socket path is not accepted as an approved absolute agent socket. A grant for an unrelated sibling path does not authorize a credential directory.

When sandboxing is disabled, the user has chosen host execution rather than an isolated filesystem and network boundary. The policy can allow relevant host credential mechanisms for applicable command roots. That still does not make every shell command a Git or SSH command: the root-command check determines whether the credential mechanism is relevant.

## Git credentials: disabled by default, available after approval

Git authentication is a common reason a command works in the user's terminal but fails inside a managed shell. A developer may rely on a credential helper, Git Credential Manager, GitHub CLI authentication, a custom askpass program, a credential file, or SSH-based remotes.

Passing all of these resources to every command would be convenient but would weaken sandbox isolation. A repository build script or arbitrary shell command should not receive credential access merely because the user has authenticated Git on the host.

M31A therefore keeps credential helpers disabled unless the command and its permission grants authorize the relevant configuration paths. The policy recognizes Git and GitHub CLI roots for Git credential use. In sandboxed execution, the relevant paths include common Git configuration and credential locations, XDG Git and GitHub CLI configuration, and supported custom Git or GitHub CLI config paths.

The proactive suggestions align with this policy. For Git, M31A can request read access to the SSH configuration directory, global Git config, XDG Git-related configuration, a configured global Git config file, and an absolute SSH-agent socket. The Git credentials file is treated as mutable state and can be requested read-write because a credential helper may need to update it. Optional cache directories can also be suggested when they exist.

After approval, the execution service can preserve the configured Git credential helper behavior. Without the relevant approval, it injects a Git configuration override that clears credential.helper. It also retains other safeguards: system Git configuration is disabled for the child process, hooks and filesystem monitoring remain disabled, and pager/editor behavior is controlled for a managed coding workflow.

The goal is not to make Git authentication fail permanently inside M31A. It is to make the transition from an isolated command to a credential-aware command explicit and reviewable.

## SSH configuration and agent forwarding have a separate gate

SSH credentials are related to Git, but they require their own authorization decision. An SSH-based Git remote may need SSH configuration and identity files. A direct SSH command may need the same files. Another common setup relies on SSH_AUTH_SOCK to communicate with an agent holding unlocked keys.

M31A checks whether the parsed command roots are relevant to SSH credentials, including Git, SSH, SCP, and SFTP. In a sandboxed run, access to the SSH configuration directory or an explicitly approved agent socket is required before SSH credential behavior is preserved.

Agent forwarding has an additional condition: the socket must be present, absolute, and covered by an approved path grant. Approval of a broad category such as Git or SSH is not enough to forward an arbitrary socket. If those conditions are not met, SSH_AUTH_SOCK is removed from the child environment.

This explicit removal matters even when environment sanitization is customized. A future allowlist change must not accidentally bypass the credential decision. The execution service therefore deletes the socket variable unless the credential policy has authorized forwarding.

The policy can also recognize an approved socket path directly, without treating that as blanket access to the entire SSH directory. Path-boundary checks prevent an unrelated sibling directory from being mistaken for the approved endpoint.

## Prompts must match the execution mode

Credential access is not useful if a process waits forever for a prompt that cannot be displayed. M31A continues to distinguish interactive execution from non-interactive work.

Git terminal prompting and Git Credential Manager's interactive mode are enabled only when the execution is interactive and the relevant credential mechanism has been approved. Otherwise, GIT_TERMINAL_PROMPT remains disabled and GCM_INTERACTIVE is set to a non-interactive mode.

GitHub CLI's GH_PROMPT_DISABLED setting follows the same rule: it is removed only when an interactive, approved Git credential flow is available; otherwise, it remains set. GIT_ASKPASS and SSH_ASKPASS are copied from the source environment only when their respective credential access is allowed. When the mechanism is not authorized, the variables are explicitly blanked.

The execution environment also continues to clear display and desktop-bus variables for the managed command. M31A does not implicitly launch arbitrary host GUI authentication dialogs as a side effect of shell execution.

These controls determine which prompt mechanisms may be available under the execution mode M31A is using. They do not give every command a terminal, and they do not make non-interactive automation wait for a user who cannot respond.

## A more useful child-process fallback

M31A normally uses a pseudo-terminal for interactive shell execution. If PTY creation fails and execution falls back to a child process, the process still needs a way to receive input. Previously, the fallback used an ignored stdin stream, leaving an interactive command without an input path.

The fallback now creates a piped stdin stream for interactive requests and keeps stdin ignored for non-interactive commands. The execution lifecycle handle writes incoming input to the child process. Output listeners also tolerate absent stdout or stderr streams, making the fallback path more defensive.

There is an important limitation: a pipe is not a terminal. It supports line-oriented input but does not provide a controlling TTY, job control, terminal resize behavior, or the full terminal semantics expected by some full-screen applications. Programs that require a real terminal still need a functioning PTY. This change improves the fallback; it does not pretend that every interactive CLI works without one.

## Testing the boundaries

The PR adds two focused policy modules with dedicated tests.

The shell-environment tests cover environment override precedence, PATH merging and de-duplication, marker parsing, shell selection, shell-specific probe arguments, account-shell fallback, platform behavior, probe failures, timeouts, cache invalidation, and least-recently-used eviction. They also cover the explicit opt-out and cases where no PATH can be discovered.

The credential-policy tests cover unrelated commands, sandboxed and unsandboxed behavior, missing network grants, read-only and read-write grants, parent-directory grants, path-boundary rejection, custom configuration paths, SSH-agent socket approval, relative socket rejection, Windows drive paths, UNC paths, and cases where a private-key file should not authorize an entire directory.

Execution-service regression tests exercise environment propagation, executable resolution against an explicit PATH, Git credential helper overrides, askpass handling, SSH-agent isolation, prompt settings, and the child-process fallback's stdin configuration. ShellTool tests cover the integration points where proactive permissions and environment composition are applied.

The two new policy modules have a dedicated Vitest coverage configuration requiring 100% statements, branches, functions, and lines. That threshold is intentionally scoped. It does not mean every statement in the existing shell execution service, sandbox manager, or the entire repository has 100% coverage. Existing execution and sandbox code receives focused regression coverage; the new decision-making modules have the stricter module-level requirement.

The PR's GitHub Actions run completed successfully across Node.js 20 and 22 test shards, lint and typecheck, macOS smoke testing, bundle checks, and the CI gate. The Markdown link check also passed. This is useful evidence that the change satisfies the repository's automated checks. It is not a claim that every Linux distribution, desktop launcher, shell startup configuration, credential manager, or version of every external CLI has been manually tested.

## What this change does not claim

PATH discovery is not full shell-session emulation. M31A imports the discovered PATH, not every variable, alias, function, prompt setting, or interactive behavior from the login shell. If a tool depends on a variable defined only by a profile, that variable still needs to be configured through the supported environment mechanism.

External CLI permission discovery does not guarantee that a command is installed or authenticated. The executable must exist and be resolvable through the execution PATH. The user's own CLI configuration must be valid, and third-party applications may change their storage layout. M31A can recognize common paths, but it cannot promise compatibility with undocumented locations indefinitely.

A permission suggestion is not a permission grant. In sandboxed operation, the user or an applicable saved policy must authorize the required network and filesystem access. The purpose of proactive discovery is to make the request visible, not to silently widen the sandbox.

Credential support does not mean that every command receives host credentials. Parsed command roots, permission sources, filesystem grants, sandbox mode, and interactive state all affect the final environment. Credentials should remain unavailable when the relevant approval conditions are absent.

Finally, a child-process stdin pipe does not become a PTY. The fallback is more useful for line-oriented interaction, but full-screen terminal programs still need a functioning pseudo-terminal. These limitations belong in the feature description rather than being hidden behind a broad compatibility claim.

## Why this belongs in the core shell path

It would have been possible to address individual failures with special cases: append a common package-manager directory to PATH, hard-code a credential variable for Git, or ask users to run a separate setup script for each CLI. Those fixes would leave the underlying boundary unresolved and become harder to maintain as tools change.

The normal ShellTool path is the right place to solve this because environment composition, permission requests, sandbox preparation, and process spawning are already coordinated there. A shared resolver can serve multiple commands. A shared credential policy can make authorization decisions consistently. A tool-specific path map can describe the state an external CLI needs without embedding that CLI's own behavior into M31A.

It also establishes a standard for future additions. A new external command should not be added only because it is popular. Its network needs, configuration paths, mutable state, credential mechanisms, and sandbox behavior should be understood. Sensitive configuration should be read-only where sufficient; mutable authentication state should be requested only when necessary; and the execution layer must enforce the approval result.

The principle is simple: discover narrowly, request explicitly, authorize independently, and pass only the environment the approved command needs.

## A more dependable environment for everyday development

The best outcome for a developer is not another setting to learn. It is that the CLI already installed on the machine can be found from M31A, that its normal state can be made available through an understandable permission request, and that unrelated shell commands do not inherit sensitive access without approval.

PR #142 moves M31A closer to that experience. It improves login-shell PATH discovery, preserves the intended host environment while honoring configured overrides, resolves executables against the environment used for execution, and makes Git and SSH credential access more precise. It also makes common external coding CLIs easier to use through the existing shell and approval model.

The work is not flashy, and it does not claim to eliminate every host-specific shell problem. It makes the boundary between M31A and the developer's operating system more explicit. That is where command discovery, authentication, sandboxing, and interactive execution meet. Getting that boundary right is necessary for a coding environment that feels dependable outside one preconfigured terminal.

**Read the implementation:** [M31A PR #142](https://github.com/eshanized/M31A/pull/142) · [M31A source repository](https://github.com/eshanized/M31A) · [Merged implementation commit](https://github.com/eshanized/M31A/commit/34ecad6eb93eec8aa470004dda7d253a542582f4)
