'use client';

import { useState } from 'react';
import {
  MessageSquare,
  Search,
  Brain,
  Play,
  Wrench,
  FileCode2,
  CheckCircle2,
  Flag,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    id: 'intent',
    number: '01',
    label: 'User Intent',
    icon: MessageSquare,
    module: '@m31a/cli',
    summary: 'You describe the task in the TUI composer or pass a prompt with -p.',
    detail: 'Workspace trust is resolved before file and shell tools act freely. Settings load from user, workspace, system, and admin scopes.',
  },
  {
    id: 'understanding',
    number: '02',
    label: 'Understand',
    icon: Search,
    module: '@m31a/core · context',
    summary: 'The agent reads M31A.md, explores files, and checks prior sessions.',
    detail: 'list_directory, glob, grep_search (ripgrep), and read_file build context; session search surfaces relevant earlier work.',
  },
  {
    id: 'planning',
    number: '03',
    label: 'Planning',
    icon: Brain,
    module: 'Plan Mode · NVIDIA NIM',
    summary: 'NIM reasoning outlines the work; plan mode keeps it read-only.',
    detail: 'Thinking effort and context limits are configurable. Switch modes with Tab; exit plan mode when you approve the approach.',
  },
  {
    id: 'request',
    number: '04',
    label: 'Model Request',
    icon: Play,
    module: 'NVIDIA NIM client',
    summary: 'Prompts go to an OpenAI-compatible NVIDIA NIM endpoint.',
    detail: 'Tokens stream into the Ink UI, or into JSON/stream-json output for headless runs. Select models with -m or --list-models.',
  },
  {
    id: 'policy',
    number: '05',
    label: 'Policy & Approval',
    icon: Wrench,
    module: '@m31a/core · policy',
    summary: 'Approval modes and policy rules gate every proposed tool call.',
    detail: 'Use default, auto_edit, yolo, or plan. Commands and tools resolve to allow, prompt, or deny; hooks run on lifecycle events.',
  },
  {
    id: 'changes',
    number: '06',
    label: 'Code Changes',
    icon: FileCode2,
    module: '@m31a/core · tools',
    summary: 'The agent edits files with replace, write_file, or apply_patch.',
    detail: 'Every change is visible in the transcript. Shell commands can run in the foreground or as background processes with output inspection.',
  },
  {
    id: 'verification',
    number: '07',
    label: 'Verification',
    icon: CheckCircle2,
    module: 'Shell · test runner',
    summary: 'Run the tests, inspect the diff, and check for regressions.',
    detail: 'The agent can execute your project’s test and lint commands, then show the resulting diff before handing control back.',
  },
  {
    id: 'results',
    number: '08',
    label: 'Checkpoint',
    icon: Flag,
    module: '@m31a/core · sessions',
    summary: 'A local checkpoint records the verified result.',
    detail: 'Resume with /resume, rewind with /rewind, or search previous sessions — all stored locally under your config directory.',
  },
];

export default function AgentWorkflow() {
  const [selectedStep, setSelectedStep] = useState(WORKFLOW_STEPS[0]);

  return (
    <div className="w-full bg-surface rounded-xl border border-border p-5 md:p-8 relative overflow-hidden">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-medium text-foreground-subtle">
            Agent Loop
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Understand · Plan · Act · Verify
          </span>
        </div>
        <span className="text-xs text-foreground-subtle font-mono hidden sm:inline">
          Select a phase to inspect module internals
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 relative">
        {WORKFLOW_STEPS.map((step) => {
          const Icon = step.icon;
          const isSelected = selectedStep.id === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setSelectedStep(step)}
              aria-label={`${step.number} ${step.label}`}
              className={`flex flex-col items-center text-center p-2.5 rounded-lg transition-colors relative z-10 border text-left ${
                isSelected
                  ? 'bg-accent-subtle border-accent text-accent'
                  : 'bg-surface border-border hover:border-border-strong text-foreground-muted hover:text-foreground'
              }`}
            >
              <span className="text-[10px] font-mono opacity-60 mb-1 tabular-nums">
                {step.number}
              </span>
              <div
                className={`w-7 h-7 rounded-md flex items-center justify-center mb-1.5 transition-colors ${
                  isSelected
                    ? 'bg-accent text-white'
                    : 'bg-surface-muted border border-border text-foreground-muted'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-medium leading-tight line-clamp-2">
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 p-4 sm:p-5 rounded-lg bg-surface-muted border border-border flex flex-col md:flex-row items-start justify-between gap-5">
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-medium text-accent bg-accent-subtle px-2 py-0.5 rounded border border-accent/20">
              Phase {selectedStep.number}
            </span>
            <h4 className="text-sm font-semibold text-foreground">
              {selectedStep.label}
            </h4>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface border border-border text-foreground-subtle">
              Module: {selectedStep.module}
            </span>
          </div>

          <p className="text-xs sm:text-sm font-medium text-foreground leading-relaxed">
            {selectedStep.summary}
          </p>

          <p className="text-xs text-foreground-muted leading-relaxed">
            {selectedStep.detail}
          </p>
        </div>

        <div className="flex md:flex-col items-center gap-2 shrink-0 self-stretch justify-center md:border-l md:border-border md:pl-5 pt-3 md:pt-0 border-t md:border-t-0">
          <div className="text-center">
            <span className="block text-[11px] font-mono text-foreground-subtle">
              Control Gate
            </span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded inline-block mt-1 border border-emerald-500/20">
              Confirmed &amp; Local
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
