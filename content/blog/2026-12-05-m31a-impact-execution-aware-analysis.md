---
title: "Before the Agent Edits: What M31A Impact Adds to Codebase Understanding"
description: "How M31A Impact builds a local dependency graph, combines static relationships with LCOV evidence, and informs changes without pretending analysis is complete."
date: "2026-12-05"
author: "Eshan Roy"
category: "Engineering"
tags:
  - M31A Impact
  - Static Analysis
  - Code Intelligence
  - LCOV
  - Developer Tooling
featured: false
draft: false
updated: "2026-12-05"
---

# Before the Agent Edits: What M31A Impact Adds to Codebase Understanding

A coding agent can read the file mentioned in a prompt and still miss the change that matters. The implementation may live in another module. A public type may be consumed by several packages. A configuration field may be serialized in one place and interpreted somewhere else. A small change can have a wide effect, while a large file can contain a change with very limited reach.

This is the gap M31A Impact is designed to help investigate.

Impact is a local static code-intelligence subsystem inside M31A. It discovers supported workspace files, extracts dependency relationships, maintains an incremental graph, and answers focused queries about files, symbols, diffs, and dependency chains. The intent is not to replace a compiler, language server, test runner, or engineer. It is to give the developer and the agent a structured view of relationships that can be inspected before editing.

The central design constraint is honesty. A dependency analyzer should report the relationships it can establish, state what it cannot establish, and avoid turning missing information into confident-looking output.

## Why file-by-file reading is not enough

Repository exploration often starts with a filename from an issue or a stack trace. That is reasonable, but the target file is only one point in a larger system. A function may be imported elsewhere, a type may shape multiple call sites, or a manifest may connect a package to another workspace. If an agent makes a local edit without tracing those relationships, it can produce a change that looks correct in isolation and fails at integration time.

The obvious response is to ask a larger model to read more files. That helps only up to a point. Context windows are finite, and broad file dumps can bury the important relationships in irrelevant text. A model may infer dependencies from naming conventions or familiar patterns, but those inferences are not equivalent to evidence from the repository.

A graph offers a different interface. Instead of providing every source line, the system can provide an answer to a question: which files refer to this symbol, which modules depend on this file, or what known relationships are reachable from the current diff? The agent can then request the relevant source content for the next step.

This is not a claim that a graph is always complete. It is a way to separate discovered relationships from guessed ones and to make repository navigation more targeted.

## The current analysis boundary

M31A Impact is implemented in the core package and uses language-specific providers to extract relationships. The current supported inputs described by the project include TypeScript analysis through its syntax tree, JSON manifest parsing, and Python lexical extraction. The exact semantics differ by provider.

A TypeScript AST provider can use syntax structure to reason about imports, declarations, symbols, and supported reference forms. It is not automatically equivalent to full compiler type-checking or a language server's complete semantic model. JSON manifest parsing can discover declared package and configuration relationships, but it cannot infer every behavior of a build pipeline. Python lexical extraction can identify supported textual structures, but lexical extraction has limits compared with a full Python compiler or runtime.

Those distinctions are important for engineering use. A system should not advertise "all languages" when it supports a defined set of extraction providers. It should not say "complete dependency graph" when dynamic imports, generated code, runtime reflection, build transforms, or unsupported syntax can hide relationships. Impact is useful precisely when its output is treated as a bounded analysis result rather than an oracle.

The local graph is checksum-aware and incrementally maintained. It can reuse cached analysis when source content has not changed and reconcile removed or changed files as the workspace evolves. The index is persisted locally, with recovery and consistency behavior designed to avoid depending on a remote service. Developers can inspect index status and trigger synchronization rather than sending a full repository to an external analysis service.

## A query-oriented workflow

The CLI exposes the Impact subsystem through the `/impact` command. The current command family includes status, index, file, symbol, diff, and explain operations.

~~~text
/impact status
/impact index
/impact file packages/core/src/agent/agent-session.ts
/impact symbol AgentSession
/impact diff
/impact explain
~~~

The status query reports index coverage and workspace state. Index synchronization builds or refreshes the local dependency information. A file query investigates the known blast radius of changing a specific path. A symbol query explores relationships around a named symbol. A diff query focuses attention on the current change set, while explain provides dependency context in a form that is easier to follow.

The command also supports compact output, a maximum result count, and JSON serialization. These options matter because human and machine consumers have different needs. A terminal user may want a concise report; a script may prefer structured JSON; an agent may need a bounded list to keep the next reasoning step focused.

The model-facing `impact_analysis` tool follows the same principle. It is a read-only search tool: it can inspect Impact data without editing source files or running arbitrary shell commands. This allows the agent to ask about dependencies before deciding what to change. It also creates a clear boundary between analysis and execution.

A useful workflow looks like this:

1. Confirm the index exists and is current enough for the task.
2. Query the target file or symbol.
3. Inspect the reported relationships and open the source files that matter.
4. Compare the intended change with the current diff.
5. Make the edit through the normal tool and approval path.
6. Run the relevant checks and review the resulting diff.

Impact informs the workflow; it does not silently authorize a patch.

## What execution-aware Impact changes

Static dependency information answers one kind of question: what code is connected according to the relationships the analyzer extracted? Runtime or test-coverage evidence answers another: which instrumented lines were executed during the measured test run?

Those signals are related but not interchangeable. A dependency graph does not tell you that a function was exercised by a test. A coverage report does not tell you which imports or symbol relationships exist. Combining them can provide a richer investigation, provided the system preserves the origin and limitations of each signal.

M31A v0.2.3 adds LCOV discovery and parsing to the Impact subsystem. The implementation can locate LCOV reports, read source-file records, resolve paths, and map executed or missed lines onto affected files and indexed symbol ranges. Parsed coverage data is cached using file metadata such as modification time and size, so unchanged reports do not need to be repeatedly parsed.

The system also needs to handle the mundane but important problem of path resolution. LCOV files can contain source paths relative to a package or workspace. If those paths are interpreted from the wrong working directory, coverage can be attributed to the wrong file or discarded. The implementation includes package-level source-file resolution so that records can be mapped back to the workspace files that Impact knows about.

A symbol-level summary can help prioritize review. If the changed symbol range has measured execution, that is useful context. If it has missed lines, that may deserve attention. But the report still does not prove that the test assertions are meaningful, that all input cases are covered, or that the behavior is correct.

Most importantly, absence of a report must not be represented as zero. An absent measurement means the system does not have the evidence. A measured zero means a report exists and records no execution for the measured target. Those are different conditions, and conflating them would make the output misleading.

## The semantics of unknown information

Static analysis always has a boundary. Dynamic language features, generated code, reflection, runtime-loaded modules, build-time transforms, and unsupported syntax can make relationships difficult to observe. Some paths may be ignored deliberately. Some parser operations can fail. Some symbols may not resolve.

A trustworthy graph must preserve these distinctions. The project has repeatedly emphasized that an unknown reference should remain unresolved rather than being guessed. That rule is more than a data-model preference. It prevents downstream systems from using imagined relationships as if they were verified facts.

For example, suppose a manifest references a tool by name but the local workspace does not contain a matching declaration. The graph should preserve that unresolved reference. It should not connect the tool to a similarly named item from another source. Likewise, an Impact query that cannot inspect a file should not report that the file has no dependencies. It should report the limitation.

The same logic applies when a team scheduler uses dependencies. Unknown analysis is not evidence that two tasks are independent. A safe coordinator should be able to say that a relationship is uncertain and either require more information or avoid treating the assignment as proven-safe parallel work.

## Impact-informed agent coordination

M31A includes agent-team functionality for assigning work to bounded participants. Parallelism is only valuable when the work can be integrated safely. Two agents may own separate file paths but still touch connected modules or symbols. For that reason, the v0.2.3 work expands task-owned source paths and checks static dependency relationships in both directions between proposed and active task boundaries.

The checks are deliberately conservative. Confirmed static dependencies can block a parallel assignment. Existing explicit path-overlap checks continue to apply. Symlink-safe path expansion prevents a task's declared ownership from being widened through an unexpected filesystem path. If analysis is incomplete or uncertain, the system surfaces that state rather than automatically declaring the work independent.

This is not a complete conflict-free parallel programming system. It is a stronger preflight check that can catch a class of conflicts before two agents implement incompatible changes. Integration, tests, and human review remain necessary.

An engineer should still ask: are the tasks truly separable? Is the ownership declaration accurate? Does the analysis support the proposed split? Will a shared API or invariant change underneath both tasks? Impact provides information for those decisions; it does not remove the decisions.

## How to read an Impact report responsibly

A useful report should answer four questions:

**What did the system inspect?** Confirm the files, symbols, source providers, and index state. A report is only as useful as the data it could analyze.

**What relationships were found?** Treat imports, references, manifest links, and dependency chains as evidence within the provider's stated scope. Follow important paths to their source locations.

**What remains unknown?** Look for unsupported files, unresolved names, parser diagnostics, unavailable reports, and incomplete indexing. Missing information should affect confidence.

**What action follows?** Use the results to choose source files to inspect, tests to run, or tasks to keep together. Do not let a risk label substitute for the engineering rationale.

Impact can help reduce unnecessary context and identify change neighborhoods. It cannot prove the absence of hidden runtime relationships, guarantee test adequacy, or certify that a patch is correct. A developer still needs to inspect the diff and run the checks that correspond to the change.

## What comes next

The roadmap describes continued work on Impact maturity and engineering intelligence: more dependable indexing, structured repository context, explainable risk signals, test metadata, and careful cache invalidation. Those are goals, not a reason to overstate what the present release already does.

The v0.2.3 foundation is concrete: an incremental local graph, supported language and manifest providers, query commands, a read-only model-facing tool, LCOV-derived execution information, and dependency-aware checks for team task boundaries. The next improvements should deepen correctness and explainability before expanding claims about coverage.

The larger principle is straightforward: coding agents should be able to explain why they are looking at a file, which relationships they found, what they could not resolve, and what evidence is available. M31A Impact is one part of making that kind of engineering workflow practical.

**Further reading:** [M31A source](https://github.com/eshanized/M31A), [Impact implementation and tests](https://github.com/eshanized/M31A/tree/master/packages/core/src/impact), and the [official documentation](https://eshanized.is-a.dev/M31A/).
