'use client';

import { useState } from 'react';
import {
  Bug,
  TestTube,
  Laptop,
  GitCompare,
  RefreshCw,
  Shield,
  ArrowRight,
  Terminal,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

const USE_CASES = [
  {
    id: 'fullstack',
    title: 'Feature Implementation',
    icon: Laptop,
    command: 'm31a "Add a health endpoint and run the tests"',
    summary: 'One prompt from understanding the codebase to a reviewed patch and passing tests.',
    workflow: [
      'Reads M31A.md instructions and explores relevant source files',
      'Proposes a multi-file patch through replace / apply_patch',
      'Runs your test command and shows the result',
      'Saves a checkpoint you can return to at any time',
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
      'Searches code and reads logs to narrow the cause',
      'Applies a targeted fix with visible diffs',
      'Re-runs the failing test to confirm the fix',
    ],
  },
  {
    id: 'review',
    title: 'Automated Code Review in CI',
    icon: TestTube,
    command: 'm31a -p "Review the diff for bugs" --output-format json',
    summary: 'Run the same agent headlessly and consume structured results from automation.',
    workflow: [
      'Executes a single non-interactive prompt with -p',
      'Uses read-only tools to inspect the change',
      'Emits structured JSON that your pipeline can parse',
      'Leaves the working tree untouched',
    ],
  },
  {
    id: 'worktree',
    title: 'Isolated Refactors',
    icon: GitCompare,
    command: 'm31a --worktree "Refactor the cache layer"',
    summary: 'Keep experimental changes away from your current branch with a git worktree.',
    workflow: [
      'Creates an isolated worktree for the session',
      'Explores, patches, and tests inside that worktree',
      'Presents a clean diff for review',
      'You decide when and how to integrate the result',
    ],
  },
  {
    id: 'sandbox',
    title: 'Working With Untrusted Code',
    icon: Shield,
    command: 'm31a --sandbox "Run this dependency’s test suite"',
    summary: 'Add a process boundary around tool execution when the repository is unfamiliar.',
    workflow: [
      'Resolves workspace trust before tools run',
      'Starts a Seatbelt or container sandbox for the session',
      'Runs shell commands inside the containment boundary',
      'Removes the sandbox automatically when the session ends',
    ],
  },
  {
    id: 'sessions',
    title: 'Long-Running Session Recovery',
    icon: RefreshCw,
    command: 'm31a --resume latest',
    summary: 'Resume, rewind, and search earlier work instead of re-explaining the project.',
    workflow: [
      'Reopens local session history with checkpoints',
      'Compresses context while preserving goals and decisions',
      'Rewinds to an earlier turn when direction changes',
      'Searches prior sessions for relevant decisions',
    ],
  },
];

export default function UseCases() {
  const [selectedCase, setSelectedCase] = useState(USE_CASES[0]);

  return (
    <Section id="use-cases" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <Badge variant="default" className="mb-3">
          Practical Workflows
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
          Real engineering tasks.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-foreground-muted leading-relaxed text-balance">
          M31A handles substantive developer work — from feature implementation to sandboxed experiments and headless CI reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedCase.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCase(item)}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center gap-3 ${
                  isSelected
                    ? 'bg-surface border-accent'
                    : 'bg-surface-muted border-border hover:border-border-strong text-foreground-muted'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-accent text-white'
                      : 'bg-surface border border-border text-foreground-muted'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-xs sm:text-sm font-medium truncate ${
                      isSelected ? 'text-foreground font-semibold' : 'text-foreground-muted'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-foreground-subtle truncate mt-0.5">
                    {item.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <Card
            variant="default"
            className="p-5 sm:p-7 bg-surface border border-border space-y-5"
          >
            <div>
              <span className="text-xs font-mono font-medium text-accent bg-accent-subtle px-2 py-0.5 rounded border border-accent/20">
                Workflow Specification
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mt-2">
                {selectedCase.title}
              </h3>
              <p className="text-xs sm:text-sm text-foreground-muted mt-1 leading-relaxed">
                {selectedCase.summary}
              </p>
            </div>

            <div className="rounded-lg bg-[#0b0d13] border border-[#222838] p-3.5 text-xs font-mono text-gray-200">
              <div className="text-gray-500 mb-1 flex items-center justify-between text-[11px]">
                <span>Terminal Command</span>
                <Terminal className="w-3 h-3 text-gray-500" />
              </div>
              <div className="text-emerald-400 break-all leading-relaxed">
                $ {selectedCase.command}
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-medium text-foreground block">
                Agent Execution Steps:
              </span>
              <ol className="space-y-2">
                {selectedCase.workflow.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground-muted"
                  >
                    <span className="w-4 h-4 rounded bg-surface-muted border border-border text-foreground font-mono text-[10px] font-medium flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between">
              <a
                href="https://eshanized.is-a.dev/M31A/docs/getting-started/quickstart"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
              >
                Try this workflow in Quickstart
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
