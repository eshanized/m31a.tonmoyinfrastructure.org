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
    summary: 'Describe the task in the Ink TUI, pass -p headlessly, or send a prompt via Telegram.',
    detail: 'Workspace trust is resolved before file and shell tools act freely. Settings load from user, workspace, system, and admin scopes.',
  },
  {
    id: 'understanding',
    number: '02',
    label: 'Understand & Impact',
    icon: Search,
    module: '@m31a/core · impact',
    summary: 'Reads M31A.md, searches with ripgrep, and queries M31A Impact for callers and risk.',
    detail: 'grep_search, glob, read_file, and impact_analysis trace TypeScript AST, JSON manifests, Python modules, and LCOV coverage before proposing edits.',
  },
  {
    id: 'planning',
    number: '03',
    label: 'Planning',
    icon: Brain,
    module: 'Plan Mode · NVIDIA NIM & Multi-Provider',
    summary: 'Model reasoning outlines the approach while plan mode keeps the workspace read-only.',
    detail: 'Switch between NIM, Groq, OpenRouter, TokenRouter, or custom endpoints with /model; exit plan mode with Shift+Tab when ready.',
  },
  {
    id: 'request',
    number: '04',
    label: 'Model Request',
    icon: Play,
    module: 'Provider Client',
    summary: 'Prompts stream through OpenAI-compatible adapters with configurable thinking effort.',
    detail: 'Tokens stream into the Ink UI, ACP stdio, Telegram Remote, or JSON/stream-json output for CI pipelines.',
  },
  {
    id: 'policy',
    number: '05',
    label: 'Policy & Approval',
    icon: Wrench,
    module: '@m31a/core · policy',
    summary: 'Approval modes and policy rules gate every proposed tool call.',
    detail: 'Use default, auto_edit, yolo, or plan. Tools resolve to allow, prompt, or deny; JSON hooks run on lifecycle events.',
  },
  {
    id: 'changes',
    number: '06',
    label: 'Code Changes',
    icon: FileCode2,
    module: '@m31a/core · tools',
    summary: 'Edits apply through replace, write_file, or structured apply_patch.',
    detail: 'Every diff is visible in the transcript or inline Telegram approval prompt. Shell commands support foreground and background monitoring.',
  },
  {
    id: 'verification',
    number: '07',
    label: 'Verification',
    icon: CheckCircle2,
    module: 'Shell · LSP · Tests',
    summary: 'Run tests, check native LSP diagnostics, and inspect the resulting diff.',
    detail: 'Impact-informed checks and LCOV coverage reports confirm what ran and what remains unmeasured.',
  },
  {
    id: 'results',
    number: '08',
    label: 'Checkpoint',
    icon: Flag,
    module: '@m31a/core · History V2',
    summary: 'Branch-aware History V2 records the verified state locally.',
    detail: 'Resume with /resume, branch or rewind with /rewind, or search prior sessions via SQLite full-text search.',
  },
];

export default function AgentWorkflow() {
  const [selectedStep, setSelectedStep] = useState(WORKFLOW_STEPS[0]);

  return (
    <div className="card p-5 md:p-8 bg-surface border border-border">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-medium text-foreground">
            Agent Loop
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent">
            <span className="status-dot" />
            Understand · Plan · Act · Verify
          </span>
        </div>
        <span className="text-xs text-foreground-subtle font-mono hidden sm:inline">
          Select a phase to inspect internals
        </span>
      </div>

      {/* Connected pipeline nodes */}
      <div className="relative">
        <div
          className="hidden lg:block absolute top-1/2 left-6 right-6 h-px bg-border -translate-y-1/2"
          aria-hidden="true"
        />
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {WORKFLOW_STEPS.map((step) => {
            const Icon = step.icon;
            const isSelected = selectedStep.id === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setSelectedStep(step)}
                aria-label={`${step.number} ${step.label}`}
                aria-pressed={isSelected}
                className={`flex flex-col items-center text-center p-3 rounded-[10px] transition-colors border ${
                  isSelected
                    ? 'bg-accent-subtle border-accent text-accent'
                    : 'bg-surface border-border hover:border-border-strong text-foreground-muted hover:text-foreground'
                }`}
              >
                <span className="text-xs font-mono opacity-80 mb-2 tabular-nums">
                  {step.number}
                </span>
                <Icon className="w-4 h-4 mb-2 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-xs font-medium leading-tight">
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 p-4 md:p-5 rounded-[10px] bg-surface-muted border border-border flex flex-col md:flex-row items-start justify-between gap-5">
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-accent badge-sm tabular-nums">
              Phase {selectedStep.number}
            </span>
            <h3 className="text-sm font-medium text-foreground">
              {selectedStep.label}
            </h3>
            <span className="text-xs font-mono text-foreground-subtle">
              Module: {selectedStep.module}
            </span>
          </div>

          <p className="text-sm font-medium text-foreground leading-relaxed">
            {selectedStep.summary}
          </p>

          <p className="text-sm text-foreground-muted leading-relaxed">
            {selectedStep.detail}
          </p>
        </div>

        <div className="flex md:flex-col items-center justify-between md:justify-center gap-2 w-full md:w-auto shrink-0 md:border-l md:border-border md:pl-5 pt-3 md:pt-0 border-t md:border-t-0">
          <span className="text-xs font-mono text-foreground-subtle">
            Control gate
          </span>
          <span className="badge badge-success badge-sm">
            Confirmed &amp; local
          </span>
        </div>
      </div>
    </div>
  );
}
