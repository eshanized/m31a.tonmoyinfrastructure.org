---
title: "Automate Code Reviews With a Headless Coding Agent"
description: "Run M31A headlessly in CI with structured JSON output, isolate refactors in git worktrees, schedule local runs, and connect editors over ACP stdio."
date: "2026-12-27"
author: "Eshan Roy"
category: "Guide"
tags:
  - CI Automation
  - Headless CLI
  - Git Worktree
  - ACP
  - Code Review
  - Developer Workflows
  - M31A
featured: false
draft: false
updated: "2026-12-27"
---

Most developers first meet a coding agent inside an interactive terminal chat. That works well when you are actively steering a refactor, but repetitive engineering work — reviewing pull request diffs, checking dependency impact, running scheduled audits, or driving an agent from an editor — needs the same runtime without a human sitting on every prompt.

**M31A** runs its interactive Ink terminal UI, headless CLI, local hub, and ACP stdio server on top of the same core runtime. This guide shows practical ways to move from interactive sessions into repeatable automation safely.

## 1. Run non-interactive prompts with structured JSON output

Pass `-p` (or `--prompt`) together with `--output-format json` or `--output-format stream-json` to execute a single task and consume machine-readable output:

```bash
m31a -p "Review the diff for bugs" --output-format json
```

```bash
m31a -p "Summarize the risky changes in the current branch" --output-format stream-json
```

Use `json` when a downstream script parses one final response, and `stream-json` when a runner or dashboard consumes live events as the agent inspects files and runs read-only checks.

Pair headless reviews with **M31A Impact** so the agent inspects dependency relationships and LCOV coverage instead of skimming only changed lines:

```bash
m31a -p "/impact diff" --output-format json
```

## 2. Wire M31A into GitHub Actions (starter example)

In CI, treat an AI review as an advisory check that leaves the working tree untouched and reads credentials strictly from repository secrets. Below is a starter workflow pattern using Node.js 22+ and `npx m31a`:

```yaml
name: AI Diff Review

on:
  pull_request:
    types: [opened, synchronize, reopened]

permissions:
  contents: read

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Set up Node.js 22
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Run headless M31A review
        env:
          NVIDIA_API_KEY: ${{ secrets.NVIDIA_API_KEY }}
        run: |
          npx --yes m31a \
            -p "Review the git diff against origin/${{ github.base_ref }} for bugs and regressions. Do not modify files." \
            --output-format json > review.json

      - name: Upload review artifact
        uses: actions/upload-artifact@v4
        with:
          name: m31a-diff-review
          path: review.json
```

Note that this workflow uses read-only `contents: read` permissions and writes the JSON output as a build artifact for inspection rather than auto-committing patches or posting untrusted edits. Adjust the provider secret (`NVIDIA_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`, and so on) to match your team's setup.

For unattended Linux runners without Node.js 22, you can alternatively install the verified standalone binary using the [official installer](/install) with `--yes`:

```bash
curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash -s -- --yes
```

## 3. Isolate risky refactors with git worktrees and sandboxes

When running a larger automated change locally, keep it off your active working branch by combining `--worktree` with `--sandbox`:

```bash
m31a --worktree --sandbox "Refactor the cache layer"
```

That workflow gives you three practical protections:

1. Changes happen inside an isolated git worktree rather than mutating your current checkout.
2. External commands run inside the configured sandbox (AppContainer, Seatbelt, Docker, Podman, or LXC).
3. You inspect a clean diff before merging anything back — and because container sandboxes keep runtime state in `~/.m31a/sandbox-runtime`, you can still run `m31a --resume latest` after exiting.

See [How to Sandbox an AI Coding Agent Without Guessing](/blog/2026-12-27-sandbox-ai-coding-agent-safely) for the full containment checklist.

## 4. Drive local automation with hub, schedule, and ACP

Not every automated job belongs on a hosted CI server. When work depends on local repositories, toolchains, or private credentials, M31A ships three built-in automation entry points:

- **Background hub (`m31a hub`):** Runs a local background hub daemon to coordinate headless runs.
- **Recurring schedules (`m31a schedule`):** Triggers recurring coding-agent jobs on your workstation.
- **Chat connectors (`m31a connect`):** Manages supported chat connector bridges.
- **Agent Client Protocol (`m31a --acp`):** Exposes ACP over stdio JSON-RPC so compatible editors and tools can embed M31A's runtime directly.

```bash
# Start the local hub or inspect scheduled jobs
m31a hub
m31a schedule

# Run as an ACP stdio server for editor integrations
m31a --acp
```

If you need to monitor long local runs and approve tool calls while away from your keyboard, pair the local ACP gateway with Telegram using `m31a remote setup` and `m31a remote connect`. Follow the step-by-step [Telegram Remote Assistant tutorial](/tutorials/telegram-remote-assistant) — source code and model API keys stay on your machine, with no inbound ports required.

## 5. Keep Git attribution transparent on assisted commits

When you do let an agent prepare commits locally, M31A v2.7.0 supports configurable contribution attribution via `git.attribution.enabled`, `git.attribution.name`, and `git.attribution.email`. It preserves your existing Git author and committer identity, signing configuration, hooks, and commit-authorization rules, and you can adjust or disable it anytime.

## Practical guardrails for CI and scheduled runs

- [ ] Always grant least-privilege repository permissions (`contents: read` for reviews).
- [ ] Configure explicit environment variables and approval policies — never run `yolo` on untrusted pull requests from forks.
- [ ] Keep human review mandatory before merging agent-generated code or opening releases.
- [ ] Account for provider rate limits, API costs, and timeouts on busy pull-request queues.
- [ ] Redact secrets from diagnostic logs and never upload private transcripts as public artifacts.

## Explore more

- [M31A Developer Workflows](/use-cases)
- [Providers & Integrations](/integrations)
- [Official Cross-Platform Installers](/install)
- [Run One Coding Agent Across Seven Model Providers](/blog/2026-12-27-multi-provider-ai-coding-agent-setup)
- [Stopping Coding Agents From Reporting False Done](/blog/2026-12-27-prevent-ai-coding-agent-false-done)
