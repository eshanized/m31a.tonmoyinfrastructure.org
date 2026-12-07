'use client';

import { useState } from 'react';
import {
  Bug,
  TestTube,
  Network,
  GitCompare,
  RefreshCw,
  Send,
  ArrowRight,
  Terminal,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { siteConfig } from '@/lib/site-config';

const USE_CASES = [
  {
    id: 'impact',
    title: 'Static Dependency Impact Analysis',
    icon: Network,
    command: 'm31a "/impact explain packages/cli/src/commands/about.ts"',
    summary: 'Trace callers, transitive dependents, risk score, and LCOV coverage before editing.',
    workflow: [
      'Indexes TypeScript AST, JSON manifests, and Python modules into a checksum-verified local graph',
      'Traces direct callers and transitive depth across workspace packages',
      'Maps coverage/lcov.info line hits onto affected files and symbols',
      'Keeps unmeasured targets distinct from 0% coverage during planning',
    ],
  },
  {
    id: 'remote',
    title: 'Remote Session Control via Telegram',
    icon: Send,
    command: 'm31a remote setup && m31a remote connect',
    summary: 'Monitor and approve local agent tasks from Telegram while keeping keys and source local.',
    workflow: [
      'Generates a 256-bit gateway secret and registers an explicit workspace allowlist',
      'Connects via Telegram Serverless or outbound WebSocket relay with no open ports',
      'Streams live ACP progress directly to your private Telegram chat',
      'Approves or rejects tool calls using inline buttons',
    ],
  },
  {
    id: 'debugging',
    title: 'Root-Cause Debugging',
    icon: Bug,
    command: 'm31a "Diagnose the failing integration test and fix it"',
    summary: 'Reproduce, inspect, patch, and verify a failure with the agent driving your own tooling.',
    workflow: [
      'Reproduces the failure with run_shell_command',
      'Searches code with ripgrep and reads targeted line ranges',
      'Applies a minimal fix with visible diffs for confirmation',
      'Re-runs the failing test and saves a History V2 checkpoint',
    ],
  },
  {
    id: 'review',
    title: 'Automated Code Review in CI',
    icon: TestTube,
    command: 'm31a -p "Review the diff for bugs" --output-format json',
    summary: 'Run the same agent headlessly and consume structured JSON or streaming events in CI.',
    workflow: [
      'Executes a single non-interactive prompt with -p',
      'Uses read-only tools and M31A Impact to inspect changes',
      'Emits structured JSON or stream-json events for your pipeline',
      'Leaves the working tree untouched',
    ],
  },
  {
    id: 'worktree',
    title: 'Isolated Worktree Refactors',
    icon: GitCompare,
    command: 'm31a --worktree --sandbox "Refactor the cache layer"',
    summary: 'Keep experimental changes away from your active branch inside a git worktree and sandbox.',
    workflow: [
      'Creates an isolated git worktree for the session',
      'Confines tool calls inside Seatbelt, Docker, or Podman',
      'Runs tests inside the containment boundary',
      'Presents a reviewable diff before you merge anything',
    ],
  },
  {
    id: 'sessions',
    title: 'Branching History V2 Recovery',
    icon: RefreshCw,
    command: 'm31a --resume latest',
    summary: 'Resume, branch, rewind, and search earlier sessions with SQLite full-text search.',
    workflow: [
      'Opens the History V2 session browser via /resume',
      'Branches conversations cleanly with /rewind when direction changes',
      'Compresses older turns while preserving goals and edited files',
      'Searches prior sessions locally under your config directory',
    ],
  },
];

export default function UseCases() {
  const [selectedCase, setSelectedCase] = useState(USE_CASES[0]);

  return (
    <Section id="use-cases" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Practical Workflows
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Real engineering workflows
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          From dependency impact tracing and remote Telegram steering to isolated worktree refactors and headless CI reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-5 min-w-0 space-y-2">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedCase.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCase(item)}
                aria-pressed={isSelected}
                className={`w-full text-left p-4 rounded-[10px] border transition-colors flex items-center gap-3 ${
                  isSelected
                    ? 'bg-surface border-accent'
                    : 'bg-surface-muted border-border hover:border-border-strong text-foreground-muted'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-surface border border-border text-foreground-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-medium truncate ${isSelected ? 'text-foreground' : 'text-foreground-muted'}`}>
                    {item.title}
                  </h3>
                  <p className="text-xs text-foreground-subtle truncate mt-0.5">
                    {item.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 min-w-0">
          <Card variant="default" className="p-5 md:p-8 bg-surface border border-border space-y-6">
            <div>
              <span className="badge badge-accent badge-sm">
                Workflow specification
              </span>
              <h3 className="font-display font-medium text-foreground mt-3">
                {selectedCase.title}
              </h3>
              <p className="text-sm text-foreground-muted mt-2 leading-relaxed">
                {selectedCase.summary}
              </p>
            </div>

            <div className="terminal-window p-4 font-mono text-xs text-[#eef0f5]">
              <div className="text-[#7a8296] mb-2 flex items-center justify-between text-xs">
                <span>Command</span>
                <Terminal className="w-4 h-4 text-[#7a8296]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="text-[#4cc38a] break-all leading-relaxed text-sm">
                $ {selectedCase.command}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-sm font-medium text-foreground block">
                Execution steps
              </span>
              <ol className="space-y-2.5">
                {selectedCase.workflow.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-foreground-muted"
                  >
                    <span className="w-6 h-6 rounded-[6px] bg-surface-muted border border-border text-foreground font-mono text-xs flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <a
                href={`${siteConfig.links.docs}docs/getting-started/quickstart`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
              >
                Try this workflow in Quickstart
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
