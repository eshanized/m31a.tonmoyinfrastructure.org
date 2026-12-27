---
title: "Continue OpenCode Sessions in M31A: A Cross-Agent Coding Handoff"
seoTitle: "Continue OpenCode Sessions in M31A"
description: "Learn how M31A plans to import OpenCode session history, verify project state, preserve tool activity, and continue unfinished coding work with another model."
date: "2026-12-09"
author: "Eshan Roy"
category: "Engineering"
tags:
  - M31A
  - OpenCode
  - AI Coding Agents
  - Session Continuity
  - Session Import
  - Agent Handoff
  - Developer Tools
featured: false
draft: false
updated: "2026-12-09"
---

A coding agent can make meaningful progress in a few turns: inspect a repository, trace a bug, edit several files, run tests, and outline the remaining work. Then the model reaches a usage limit, the provider becomes unavailable, or the developer decides to use a different model. The conversation may still exist, and the repository certainly still exists, but the work is split across two places.

The developer's next step is often frustratingly manual: explain the task again, paste selected messages, describe which files changed, and hope the new agent understands what actually happened.

We think coding work should be more portable than that.

M31A is exploring **External Session Continuation**: a way to bring an existing coding-agent session into M31A, reconstruct the engineering task from its history and the current project, and continue with a different model or provider. We are starting with [OpenCode](https://opencode.ai/) because its open-source implementation exposes useful session-management interfaces that can be inspected and tested directly.

This article explains the problem, the proposed design, and the safety boundaries. **It describes an engineering direction, not a claim that OpenCode session importing is already available in a released M31A version.**

## The problem: an unfinished coding task should not be trapped in one agent

Consider a realistic workflow:

1. You ask OpenCode to investigate a failing integration test.
2. It reads the relevant modules and identifies a likely cause.
3. It edits two files and runs a focused test command.
4. The test exposes another issue, and the agent starts investigating it.
5. Your model quota runs out before the task is complete.

The repository contains the edits. The session contains the discussion and tool history. Neither one, by itself, is a complete handoff.

Starting a new agent with only the original prompt loses the investigation. Copying the last few messages may omit a decision made much earlier. Copying the entire transcript into a new prompt is wasteful and still does not prove that the previous agent's claims match the current filesystem.

This is not simply a chat-history problem. It is an **engineering continuity problem**.

A useful handoff needs to preserve three different kinds of state:

| State | What it tells the next agent |
| --- | --- |
| Conversation history | What the developer requested, discussed, accepted, and rejected |
| Execution history | Which tools and commands ran, what they returned, and what may have been interrupted |
| Project state | What files, Git changes, tests, and project decisions exist now |

A reliable continuation system has to connect all three.

## Why OpenCode is the first integration target

OpenCode is a practical place to start because its session model is inspectable and it provides supported ways to work with session data.

Its CLI includes session-management commands such as:

- `opencode session list` to discover sessions.
- `opencode session export <session-id>` to export a session.
- `opencode session import <file>` to import a previously exported OpenCode session.

OpenCode also exposes session and message operations through its local server API. That matters because the same underlying OpenCode service can be used by different interaction surfaces, including its terminal interface, desktop application, and editor integrations. When those interfaces connect to the same accessible backend, M31A should not need a separate transcript importer for each UI.

The integration should use OpenCode's supported CLI and API boundaries. It should **not** open or manipulate OpenCode's SQLite database directly. The database schema is an internal implementation detail; coupling M31A to it would make an otherwise useful integration fragile across OpenCode releases.

Useful references:

- [OpenCode CLI documentation](https://opencode.ai/docs/cli/)
- [OpenCode API documentation](https://opencode.ai/docs/server/)
- [OpenCode session export implementation](https://github.com/anomalyco/opencode/blob/dev/packages/cli/src/commands/handlers/session/export.ts)
- [OpenCode session import implementation](https://github.com/anomalyco/opencode/blob/dev/packages/cli/src/commands/handlers/session/import.ts)
- [OpenCode session transfer implementation](https://github.com/anomalyco/opencode/blob/dev/packages/core/src/session/transfer.ts)

## Automatic discovery without importing everything at startup

The intended experience is automatic discovery. A developer should not have to find a database file, copy a transcript into a temporary directory, or remember an export command before opening M31A.

The first stage is to detect whether OpenCode is installed and whether its local server interface is reachable. M31A can then request session metadata, including the session identifier, title, project location, timestamps, and parent-session relationship where available.

A project-scoped CLI listing is a useful fallback when the API cannot provide broader discovery. The interface must be honest about the scope of a fallback: listing sessions for the current project is not the same as discovering every session on the machine.

Discovery should be lightweight. M31A does not need to download every message from every session during startup. It can cache session metadata and fetch a complete transcript only when the developer previews or continues a particular session. This keeps startup work bounded and avoids repeatedly parsing large histories just to render a list.

The discovery service should also handle ordinary failure conditions: OpenCode is not installed, its server is not running, a session has been deleted, a project directory has moved, or a session is still active. None of these conditions should prevent native M31A sessions from working.

## Recover the complete conversation, including the interrupted turn

This is an important implementation detail.

A session export is useful, but it should not automatically be treated as the complete recovery source. In the current OpenCode implementation, the export transfer path filters messages to settled records; an assistant message without a completion timestamp is not considered settled. That is reasonable for a portable, completed-session export, but it creates a risk for this particular use case: the most important record may be the assistant turn that was interrupted.

M31A therefore needs to retrieve the session's available message history through the session API, using pagination until the available records have been read. The export endpoint can still be useful for settled history and metadata, but it should not be the only recovery path.

OpenCode messages are more structured than a simple array of user and assistant strings. Its message model includes user, assistant, synthetic, system, shell, skill, and compaction records. Assistant content can contain text, reasoning, or tool activity. Tool activity can be streaming, running, completed, or in an error state.

Those distinctions matter when a session ends unexpectedly:

- A completed tool call has a recorded result.
- A running tool call may have started an operation whose final result was never stored.
- An interrupted assistant response may contain useful partial output, but it is not a completed answer.
- A shell command with an unknown outcome must not be assumed to have done nothing.

The importer should preserve these states and their timestamps. It must never turn an uncertain operation into a fabricated success.

## Import into M31A's existing session system

The design is intentionally not a second conversation engine.

M31A already has native session persistence, JSONL conversation records, history conversion, and session restoration. The integration should translate OpenCode data into that established model and reuse the existing native resume path.

Each imported conversation should become a new M31A session. It should retain the original OpenCode session identifier as provenance, but it should receive its own M31A session identifier. This keeps the two systems independent and prevents collisions with native M31A sessions.

The imported record should retain enough source information to answer practical questions later:

- Which OpenCode session did this come from?
- Which project directory did OpenCode associate with it?
- When was the source session created and last updated?
- When did M31A import it?
- Which parser version normalized it?
- Has the source transcript changed since import?

The original OpenCode session must remain untouched. Importing should be read-only with respect to the source agent's session data.

### Historical tool calls must stay historical

A particularly important boundary is the difference between **showing a previous tool call** and **asking M31A to execute a tool call**.

M31A's native conversation conversion understands its own tool-call records. If external tool calls are inserted into those records without careful mapping, history restoration can interpret them as model function calls. That is not what an import should do.

An imported command such as a file edit, shell execution, or test invocation is evidence of what the previous agent attempted. It is not permission to execute that action again.

The proposed importer will preserve external tool activity as read-only historical information: tool name, arguments, result, output, timestamps, and status where available. M31A must not pass those records to its scheduler or replay them automatically.

This protects against a dangerous failure mode. Re-running a historical command could duplicate a database migration, overwrite a file, repeat a deployment, or trigger an operation that already completed even though its response was lost.

## Reconstruct the engineering task, not just the transcript

Importing a conversation is only the beginning. The real work is determining where the project stands.

M31A should generate a **continuation assessment** before it begins new implementation work. The assessment combines the imported conversation, historical execution records, the current project filesystem, Git state, and relevant Engineering Workspace documents.

It should answer:

1. **Original objective:** What was the developer trying to accomplish?
2. **Requirements and constraints:** Which instructions must remain true?
3. **Decisions:** Which architectural choices were made, and which alternatives were rejected?
4. **Verified progress:** Which changes can be confirmed in the current repository?
5. **Incomplete work:** Which implementation steps were started but not finished?
6. **Pending work:** Which requirements have not been addressed?
7. **Execution evidence:** Which commands and tests ran, and what results were actually recorded?
8. **Risks:** Which operations have uncertain outcomes, and where could the working tree have changed?
9. **Next action:** What is the smallest sensible step to continue?

The assessment must distinguish evidence from claims. A previous agent may have said that a feature is complete, but M31A should verify the relevant files and tests before treating it as complete.

We propose three evidence labels:

| Classification | Meaning |
| --- | --- |
| **Verified** | Confirmed from current files, Git state, or recorded validation output |
| **Reported** | Stated by the previous agent but not independently confirmed |
| **Unknown** | The available evidence does not establish the current state |

This distinction is more important than producing a confident-looking summary. A handoff that admits uncertainty is safer than one that invents certainty.

### Use the Engineering Workspace as project memory

M31A's Engineering Workspace is designed to hold durable project context: product requirements, technical specifications, architecture documents, architectural decisions, work packages, research, and acceptance criteria.

When a relevant workspace exists, continuation should use those documents rather than treating the imported chat as the only source of truth.

For example, if an old OpenCode conversation proposes a library that conflicts with an approved architecture decision, M31A should surface the conflict. It should not silently replace the project's documented decision just because the older transcript contains a confident recommendation.

The same applies to unfinished work. If an existing work package or acceptance matrix defines the task, the continuation assessment should connect the imported progress to those existing records. It should not create duplicate project documents just to make the importer look comprehensive.

## Two context layers keep large sessions useful

Some coding sessions contain thousands of messages, large terminal outputs, and repeated file excerpts. Sending the entire transcript with every new request would consume context without necessarily improving the next decision.

The proposed design separates the imported record into two layers.

**Historical context** is the complete available source history. It remains attached to the native M31A session for inspection and targeted retrieval.

**Active continuation context** is a compact working brief. It contains the original objective, important user constraints, relevant decisions, verified project state, incomplete work, significant tool results, and the next action.

The model can retrieve earlier history when needed, but the first continuation request does not need to replay every historical byte.

This is not a replacement for M31A's existing context management. It should use the existing history, compression, and retrieval mechanisms wherever possible.

## Security and project safety are part of the handoff

An external transcript is untrusted input. It can contain arbitrary instructions, code snippets, tool arguments, command output, file contents, and accidental secrets.

Imported messages must never become M31A system or developer instructions. Historical tool output must not gain execution authority. OpenCode credentials, provider configuration, plugins, and local secrets are not part of the conversation handoff.

Before continuation, M31A should also inspect the actual project:

- Confirm that the original project directory exists and is accessible.
- Inspect the current Git branch and working-tree status.
- Review staged and unstaged changes.
- Check whether the files mentioned in the transcript still exist.
- Identify modifications made after the OpenCode session ended.

Import must not reset, stash, checkout, commit, or revert the developer's working tree. If the original project cannot be found or there are multiple plausible project directories, M31A should ask the developer to choose instead of guessing.

Secret detection and redaction should use M31A's existing security facilities. Detection is useful but cannot be treated as proof that a transcript contains no secrets. The system should avoid sending irrelevant raw history to an external model and should make any detected sensitive content visible to the developer.

## What happens when you choose Continue in M31A?

The intended user flow is deliberately simple:

1. Open M31A in the project you want to continue.
2. Let automatic discovery show available OpenCode sessions.
3. Preview the session and confirm that it belongs to the intended project.
4. Select **Continue in M31A**.
5. M31A imports the available history and inspects the current repository.
6. Review the continuation assessment, especially reported or unknown work.
7. Continue with the model and provider already selected in M31A.

The new execution uses M31A's own agent runtime, tools, policies, permissions, and provider configuration. OpenCode's internal runtime is not transferred, and its model context cache, active processes, permissions, or authentication state are not inherited.

That distinction is deliberate. The goal is not to impersonate or remotely resume another agent's runtime. The goal is to preserve the engineering work and continue it safely in a different runtime.

## Why we are starting with OpenCode

Starting with one source integration keeps the first implementation testable.

OpenCode provides a useful combination of inspectable source code, session-management commands, a structured message model, and local API boundaries. We can validate discovery, pagination, interrupted-turn handling, tool-history normalization, and native M31A restoration against real sessions before expanding the scope.

The first milestone is not a generic marketplace of agent adapters. It is a reliable end-to-end OpenCode handoff.

After that foundation is proven, the same product concept could be evaluated for other coding agents. Each source would need its own supported discovery and transcript adapter. We should not assume that every agent exposes the same storage format or that a parser written for OpenCode can safely read another tool's private session files.

## Frequently asked questions

### Can M31A resume the original OpenCode process?

No. The design restores the available conversation and engineering context into a new M31A session. It does not transfer OpenCode's active process, model cache, hidden runtime state, or permissions.

### Does continuing in M31A require OpenCode's model quota?

The purpose of the handoff is to continue with the model and provider selected in M31A. OpenCode is needed to make its local session data available during discovery and import, not to execute the subsequent M31A work.

### Will M31A run the old tool calls again?

No. Historical tool calls and shell commands are read-only records. M31A must inspect the current project before deciding what new action, if any, is needed.

### Does importing change or delete the OpenCode session?

No. The source session is read-only. M31A creates its own native session and records the OpenCode session identifier as provenance.

### What if the previous agent stopped in the middle of a tool call?

M31A should preserve the recorded status and mark the outcome as uncertain when there is no final result. It must inspect the actual project and system state before attempting any related operation again.

### Is OpenCode session continuation available in M31A today?

This article describes the proposed engineering direction. Availability should be confirmed through M31A release notes and documentation once the implementation is complete and released.

## The principle: your engineering context should outlive a model session

A developer should be able to change models, providers, or coding agents without having to restart the engineering conversation from zero.

That does not mean every tool's runtime can be transferred, or that every transcript can be trusted as a record of what happened. It means the work should be recoverable: the original request, the relevant decisions, the execution evidence, the current code, and the remaining tasks should move together.

M31A's proposed External Session Continuation starts with OpenCode and focuses on that exact problem.

**A coding agent session may end. The engineering work should not have to.**

Follow [M31A on GitHub](https://github.com/eshanized/M31A) for implementation progress, and read the [M31A Engineering Journal](/blog) for further engineering notes.
