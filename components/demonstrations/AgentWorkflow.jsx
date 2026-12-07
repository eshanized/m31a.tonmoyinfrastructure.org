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
    <div className="border border-border rounded-[10px] overflow-hidden bg-surface">
      {/* Top Metro Tab Strip with bottom indicator bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 divide-y sm:divide-y-0 sm:divide-x divide-border border-b border-border bg-background">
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
              className={`flex flex-col items-start text-left p-3.5 transition-colors border-b-2 ${
                isSelected
                  ? 'bg-surface border-b-accent text-foreground'
                  : 'border-b-transparent text-foreground-muted hover:text-foreground hover:bg-surface/60'
              }`}
            >
              <div className="w-full flex items-center justify-between mb-2">
                <span className={`text-xs font-mono tabular-nums ${isSelected ? 'text-accent' : 'text-foreground-subtle'}`}>
                  {step.number}
                </span>
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-accent' : ''}`} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <span className="text-xs font-medium leading-tight">
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Split Inspection Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-6 md:p-8 space-y-3 lg:border-r lg:border-border">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="badge badge-accent badge-sm tabular-nums">
              Phase {selectedStep.number}
            </span>
            <h3 className="text-lg font-display font-medium text-foreground">
              {selectedStep.label}
            </h3>
            <span className="text-xs font-mono text-foreground-subtle">
              Module: {selectedStep.module}
            </span>
          </div>

          <p className="text-base font-medium text-foreground leading-relaxed">
            {selectedStep.summary}
          </p>

          <p className="text-sm text-foreground-muted leading-relaxed">
            {selectedStep.detail}
          </p>
        </div>

        <div className="lg:col-span-4 p-6 md:p-8 bg-background-soft flex flex-col justify-between gap-4 border-t lg:border-t-0 border-border">
          <div className="space-y-1">
            <span className="text-xs font-mono text-foreground-subtle block">
              Execution invariant
            </span>
            <div className="text-sm font-medium text-foreground">
              Understand · Plan · Act · Verify
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <span className="text-xs font-mono text-foreground-subtle">Control gate</span>
            <span className="badge badge-success badge-sm">Confirmed &amp; local</span>
          </div>
        </div>
      </div>
    </div>
  );
}
