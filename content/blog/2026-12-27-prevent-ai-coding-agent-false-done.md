---
title: "Stopping Coding Agents From Reporting False Done"
description: "Why prompt-only guardrails fail in real repositories, and how M31A combines Impact graphs, Engineering Workspace, clarifications, and build proof."
date: "2026-12-27"
author: "Eshan Roy"
category: "Engineering"
tags:
  - Reliability
  - Agentic Coding
  - Task Verification
  - Engineering Workspace
  - M31A Impact
  - M31A
featured: false
draft: false
updated: "2026-12-27"
---

Anyone who has used an autonomous coding agent on a real repository recognizes the pattern: the agent edits two files, writes a confident summary saying everything is fixed and verified, and leaves behind a broken build, a missed caller, or an unapproved design guess.

That failure mode rarely happens because the model forgot how to write code. It happens because the **runtime** lets natural-language confidence stand in for engineering state.

Across v0.2.3, v0.2.5, v2.5.1, and v2.7.0, M31A has focused on moving those guarantees out of prompt prose and into inspectable runtime mechanisms. Here are the four failure modes that cause "false done" — and how M31A addresses each one.

## Failure mode 1: Editing without knowing the blast radius

A prompt names one file, so a naive agent reads that file and patches it. It misses the type exported to three packages, the manifest referencing it, or the test suite that has zero coverage over the edited symbol.

### M31A's approach: deterministic `/impact` first

Before editing, M31A can build and query a local, checksum-verified dependency graph via **M31A Impact**:

```text
/impact status
/impact file src/auth/session.ts
/impact symbol validateToken
/impact diff
/impact explain src/auth/session.ts
```

Two design rules keep this honest:

- **Execution evidence stays factual:** When `coverage/lcov.info` is present, Impact maps line hits onto affected files and indexed symbol ranges while keeping *unmeasured* targets distinct from *0% coverage*.
- **AI interpretation never overwrites the graph:** Natural-language `/impact` investigation builds on the deterministic report, and unknown references remain unresolved instead of turning guesses into graph edges.

Read the full breakdown in [Before the Agent Edits: What M31A Impact Adds to Codebase Understanding](/blog/2026-12-05-m31a-impact-execution-aware-analysis).

## Failure mode 2: Guessing through ambiguity in subagents

When a delegated subagent encounters a product or architectural choice that materially changes the implementation, inventing an assumption quietly corrupts downstream work. Worse, if the subagent only mentions its question in text, the parent agent can mistake the message for a completed task.

### M31A's approach: `NEEDS_CLARIFICATION` as a first-class state

Introduced in [M31A v2.5.1](/blog/2026-12-14-m31a-v2-5-1-release), blocked subagents terminate with the explicit `NEEDS_CLARIFICATION` outcome (`needs_clarification` state) instead of appearing as a successful `GOAL` completion:

- `ClarificationHandoffRegistry` ties each pending question to a stable `delegationId` and `requestId`.
- Continuations validate that the answer matches the exact pending request and has not already been settled.
- When context compression summarizes earlier turns, a deterministic `<clarification_state>` block preserves answered questions verbatim alongside still-pending requests.

That prevents both silent guessing and losing a human decision halfway through a long task.

## Failure mode 3: Planning and validation trapped in chat history

Long conversations decay. Design decisions disappear off the context window, old test runs keep looking valid after subsequent edits, and a fresh session starts from scratch.

### M31A's approach: Engineering Workspace (`.m31a/.space/`)

[M31A v0.2.5](/blog/2026-12-11-m31a-v025-release) introduced a project-scoped **Engineering Workspace** stored under `.m31a/.space/`. Human-readable documents (charter, PRD, TRD, architecture, ADRs, milestones, and Work Packages) sit alongside a locked, checksum-verified runtime store for canonical tasks, dependency edges, validation fingerprints, plan-review verdicts, and human acceptance records.

```bash
m31a space init --depth standard
m31a space status
m31a space consistency
m31a space stale
m31a space plan-review
m31a space verify
m31a space accept
```

The same state is accessible inside the TUI with `/space` and via the `space_query`, `space_manage`, and `space_validate` tools. Because validation records store deterministic **fingerprints**, editing a relevant file marks prior validation stale automatically instead of letting an old pass justify a new diff.

## Failure mode 4: Accepting prose as proof of verification

The classic false-done bug is simple: the agent runs a unit test, skips the build (or fails a deployment), edits another line, and declares the task complete.

### M31A's approach: `TaskExecutionController` in v2.7.0

As detailed in [M31A v2.7.0](/blog/2026-12-26-m31a-v2-7-0-release), M31A enforces structured execution lifecycle state directly in the runtime:

| Concern | Prompt-only agent | M31A `TaskExecutionController` |
| --- | --- | --- |
| Research progress | Tracks whether new file paths appeared | Recognizes first reads and unseen ranges; bounds `codebase_investigator` turns |
| Write scope | Told in system prompt not to touch extra files | Checked at the execution boundary after `BeforeTool` hooks run |
| Verification categories | Accepts any command containing the word "test" | Records executable, args, cwd, exit status, and category (test, build, typecheck, lint, check) |
| Post-edit staleness | Easy to reuse an older pass | File mutations mark earlier verification evidence stale |
| Operational failures | Hidden behind a confident final paragraph | Failed operations stay recorded until a successful retry recovers them |

A required build can no longer be satisfied by running unit tests alone, and bounded task state (discovered ranges, search signatures, verification evidence, and operation outcomes) is validated when restored after history truncation or compression.

## Where honesty still matters

None of these mechanisms turn an LLM into an infallible engineer — and treating them as a guarantee would repeat the exact mistake we are trying to fix:

- **Task intent classification uses deterministic heuristics.** Unfamiliar wording can be classified conservatively rather than perfectly.
- **Static analysis has explicit scope limits.** M31A Impact covers TypeScript/JavaScript ASTs, JSON manifests, and Python lexical extraction (not a full Python AST), plus installed language servers via native LSP.
- **Runtime policy is not a replacement for an OS sandbox.** With `M31A_SANDBOX=false`, task scope checks do not impose OS-level read-only filesystem mounts.
- **Human review remains the final gate.** Passing automated checks confirms what those checks tested — not that the product requirement or edge-case design is right.

## Try the workflow on a real repository

1. Install M31A from the [official installer page](/install) or with `npx m31a`.
2. Initialize project context with `m31a space init --depth standard`.
3. Inspect dependencies with `/impact status` before making structural edits.
4. Keep verification explicit and review the final diff before calling `m31a space accept` or merging.

## Further reading

- [M31A Architecture](/architecture)
- [M31A Features Reference](/features)
- [M31A v2.7.0: Stronger Execution Governance, Security, and Correctness](/blog/2026-12-26-m31a-v2-7-0-release)
- [How to Sandbox an AI Coding Agent Without Guessing](/blog/2026-12-27-sandbox-ai-coding-agent-safely)
- [Choosing an Open-Source Terminal AI Coding Agent](/blog/2026-12-27-open-source-terminal-ai-coding-agent)
