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
    detail: 'Workspace trust is resolved before file and shell tools act freely. Settings load from user, workspace, system, and admin scopes, alongside Engineering Workspace context in .m31a/.space/.',
  },
  {
    id: 'understanding',
    number: '02',
    label: 'Understand & Impact',
    icon: Search,
    module: '@m31a/core · impact',
    summary: 'Reads M31A.md, searches with ripgrep, inspects native LSP diagnostics, and queries M31A Impact.',
    detail: 'grep_search, glob, read_file, lsp, and impact_analysis trace TypeScript AST, JSON manifests, Python modules, and LCOV coverage before proposing edits.',
  },
  {
    id: 'planning',
    number: '03',
    label: 'Planning',
    icon: Brain,
    module: 'Plan Mode · NVIDIA NIM & Multi-Provider',
    summary: 'Model reasoning outlines the approach while plan mode keeps the workspace read-only.',
    detail: 'Switch between NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, or custom endpoints with /model; exit plan mode with Shift+Tab when ready.',
  },
  {
    id: 'request',
    number: '04',
    label: 'Model Request',
    icon: Play,
    module: 'Provider Resolver',
    summary: 'Provider-aware resolution preserves { providerId, modelId } identity and tool-calling capability.',
    detail: 'Tokens stream into the Ink UI, ACP stdio, Telegram Remote, or JSON/stream-json output for CI pipelines without leaking NIM-specific parameters to other providers.',
  },
  {
    id: 'policy',
    number: '05',
    label: 'Policy & Clarification',
    icon: Wrench,
    module: '@m31a/core · policy',
    summary: 'Approval modes, policy rules, and NEEDS_CLARIFICATION handoffs gate every proposed tool call.',
    detail: 'Use default, auto_edit, yolo, or plan. If a delegated agent needs a material user decision, it pauses as blocked in ClarificationHandoffRegistry rather than guessing.',
  },
  {
    id: 'changes',
    number: '06',
    label: 'Code Changes',
    icon: FileCode2,
    module: '@m31a/core · tools',
    summary: 'Edits apply through replace, write_file, or structured apply_patch.',
    detail: 'Every diff is visible in the transcript or inline Telegram approval prompt. Shell commands support foreground and background monitoring inside optional sandboxes.',
  },
  {
    id: 'verification',
    number: '07',
    label: 'Verification',
    icon: CheckCircle2,
    module: 'Shell · LSP · /space',
    summary: 'Run tests, check native LSP diagnostics, and verify acceptance criteria in Engineering Workspace.',
    detail: 'Impact-informed checks, LCOV coverage reports, and .m31a/.space/ validation fingerprints confirm what ran and detect stale validations automatically.',
  },
  {
    id: 'results',
    number: '08',
    label: 'Checkpoint',
    icon: Flag,
    module: '@m31a/core · History V2',
    summary: 'Branch-aware History V2 records the verified state locally, preserving <clarification_state>.',
    detail: 'Resume with /resume, branch or rewind with /rewind, import OpenCode sessions via /opencode, or search prior sessions via SQLite full-text search.',
  },
];

export default function AgentWorkflow() {
  const [selectedStep, setSelectedStep] = useState(WORKFLOW_STEPS[0]);
  const activeIndex = WORKFLOW_STEPS.findIndex((step) => step.id === selectedStep.id);

  return (
    <div className="panel ticked overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-4 py-2.5 font-mono text-[10px] text-foreground-subtle sm:px-5">
        <span className="inline-flex items-center gap-2">
          <span className="status-dot" aria-hidden="true" />
          agent loop / deterministic
        </span>
        <span className="tabular-nums">
          stage {selectedStep.number} / 08 · understand · plan · act · verify
        </span>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-px origin-left bg-accent transition-transform duration-500"
          style={{
            transform: `scaleX(${(activeIndex + 1) / WORKFLOW_STEPS.length})`,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        <div className="flex snap-x gap-2 overflow-x-auto border-b border-border bg-background p-3 scrollbar-none">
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
                className={`group relative flex min-w-[136px] flex-1 snap-start flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-accent/50 bg-surface-muted/70 text-foreground'
                    : 'border-border text-foreground-muted hover:bg-surface-muted/40 hover:text-foreground'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isSelected ? 'text-accent' : 'text-foreground-subtle'
                    }`}
                  >
                    {step.number}
                  </span>
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                      isSelected ? 'text-accent' : 'text-foreground-subtle group-hover:text-foreground'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <span className="text-[11px] font-medium leading-tight sm:text-xs">
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative overflow-hidden p-6 md:p-8 lg:col-span-8 lg:border-r lg:border-border">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 -top-6 select-none font-display text-[7rem] leading-none tracking-[-0.06em] text-foreground/[0.05] sm:text-[9rem]"
          >
            {selectedStep.number}
          </span>

          <div className="relative space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="badge badge-accent badge-sm tabular-nums">
                Phase {selectedStep.number}
              </span>
              <h3 className="text-lg font-display font-medium text-foreground">
                {selectedStep.label}
              </h3>
              <span className="font-mono text-[10px] text-foreground-subtle">
                Module: {selectedStep.module}
              </span>
            </div>

            <p className="max-w-2xl text-base font-medium leading-relaxed text-foreground">
              {selectedStep.summary}
            </p>

            <p className="max-w-2xl text-sm leading-relaxed text-foreground-muted">
              {selectedStep.detail}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-border bg-background-soft p-6 md:p-8 lg:col-span-4 lg:border-t-0">
          <div className="space-y-2">
            <span className="mono-label block">execution invariant</span>
            <div className="font-mono text-[13px] leading-relaxed text-foreground">
              Understand
              <span className="px-1.5 text-foreground-subtle" aria-hidden="true">/</span>
              Plan
              <span className="px-1.5 text-foreground-subtle" aria-hidden="true">/</span>
              Act
              <span className="px-1.5 text-foreground-subtle" aria-hidden="true">/</span>
              Verify
            </div>
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-3">
              <span className="mono-label">clarification state</span>
              <span className="badge badge-success badge-sm">NEEDS_CLARIFICATION</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="mono-label">checkpoint</span>
              <span className="font-mono text-[11px] tabular-nums text-foreground-muted">
                history v2 · .m31a/.space/
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
