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
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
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
    <section id="use-cases" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="07"
          label="field notes / workflows"
          title="Real engineering workflows"
          description="From dependency impact tracing and remote Telegram steering to isolated worktree refactors and headless CI reviews."
        />

        <Reveal className="mt-8 md:mt-10">
          <div className="grid grid-cols-1 overflow-hidden rounded-large border border-border lg:grid-cols-12">
            <div className="divide-y divide-border bg-surface lg:col-span-5 lg:border-r">
              {USE_CASES.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = selectedCase.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    aria-pressed={isSelected}
                    className={`group relative flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors sm:px-6 ${
                      isSelected
                        ? 'bg-surface-muted/70 text-foreground'
                        : 'text-foreground-muted hover:bg-surface-muted/40 hover:text-foreground'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-px transition-colors ${
                        isSelected ? 'bg-accent' : 'bg-transparent'
                      }`}
                    />
                    <span
                      className={`shrink-0 font-mono text-[10px] tabular-nums ${
                        isSelected ? 'text-accent' : 'text-foreground-subtle'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-accent' : 'text-foreground-subtle'
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium">{item.title}</span>
                      <span className="mt-0.5 block truncate text-[11px] text-foreground-subtle">
                        {item.summary}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 transition-all ${
                        isSelected
                          ? 'translate-x-0 text-accent opacity-100'
                          : '-translate-x-1 text-foreground-subtle opacity-0 group-hover:opacity-100'
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-border bg-[#050806] p-6 text-[#edf0e5] sm:p-8 lg:col-span-7 lg:border-t-0">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1d2821] pb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] text-[#778172]">
                    <Terminal className="h-3 w-3 text-[#9ee08a]" strokeWidth={1.5} aria-hidden="true" />
                    workflow specification
                  </span>
                  <span className="font-mono text-[10px] text-[#9ee08a]">read-only preview</span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#edf0e5] sm:text-2xl">
                    {selectedCase.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[#a8b1a0]">
                    {selectedCase.summary}
                  </p>
                </div>

                <div className="rounded border border-[#233029] bg-[#0a100c] p-3.5 font-mono text-[11px]">
                  <div className="mb-2 flex items-center justify-between gap-2 text-[10px] text-[#778172]">
                    <span>command</span>
                    <span>{selectedCase.id}</span>
                  </div>
                  <div className="break-all text-[12px] leading-relaxed text-[#9ee08a] sm:text-[13px]">
                    <span className="mr-1.5 text-[#778172]">$</span>
                    {selectedCase.command}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="block font-mono text-[10px] text-[#778172]">
                    execution steps
                  </span>
                  <ol className="space-y-2.5">
                    {selectedCase.workflow.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-[13px] text-[#a8b1a0]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#303e33] font-mono text-[10px] tabular-nums text-[#9ee08a]">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1d2821] pt-4">
                <a
                  href={`${siteConfig.links.docs}docs/getting-started/quickstart`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9ee08a] transition-colors hover:text-[#b5eea3]"
                >
                  Try this workflow in Quickstart
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <span className="font-mono text-[10px] text-[#778172]">
                  0{USE_CASES.findIndex((c) => c.id === selectedCase.id) + 1} / 06
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
