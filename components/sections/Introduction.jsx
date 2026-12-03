import Link from 'next/link';
import {
  Terminal,
  Cpu,
  Shield,
  Layers,
  ArrowRight,
  Workflow,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function Introduction() {
  return (
    <Section id="introduction" spacing="default" background="soft">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Architecture
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Agentic coding in your terminal.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          M31A is a TypeScript monorepo using npm workspaces. A single core runtime powers the interactive TUI, headless mode, and editor integrations — with explicit controls at every step.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
        <Card
          variant="default"
          className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="badge badge-accent badge-sm">
                @m31a/core
              </span>
              <Cpu className="w-4 h-4 text-foreground-muted" aria-hidden="true" />
            </div>

            <h3 className="text-lg md:text-xl font-display font-medium text-foreground mb-3">
              Core Agent Runtime
            </h3>

            <p className="text-sm text-foreground-muted leading-relaxed mb-6 max-w-xl">
              The agent loop, NVIDIA NIM client, prompt construction, typed tools, policies, hooks, skills, and services. Model output proposes tool calls — it never executes directly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-border">
              <div className="p-4 rounded-md bg-surface-muted border border-border/50">
                <span className="text-sm font-medium text-foreground block mb-1">
                  One Core, Several Front Ends
                </span>
                <span className="text-xs text-foreground-muted">
                  TUI, headless mode, and ACP share @m31a/core
                </span>
              </div>
              <div className="p-4 rounded-md bg-surface-muted border border-border/50">
                <span className="text-sm font-medium text-foreground block mb-1">
                  NIM Native
                </span>
                <span className="text-xs text-foreground-muted">
                  OpenAI-compatible endpoint and configurable thinking effort
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
            <Link
              href="/architecture"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Explore the monorepo architecture
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Card>

        <Card
          variant="terminal"
          className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="badge badge-success badge-sm">
                @m31a/cli
              </span>
              <Terminal className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            </div>

            <h3 className="text-lg md:text-xl font-display font-medium text-white mb-3">
              Ink Terminal UI
            </h3>

            <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-xs">
              A full-screen React interface rendered through Ink: streaming transcripts, slash commands, a command palette, model switching, and session resume.
            </p>

            <div className="font-mono text-xs bg-[#090b10] p-4 rounded border border-[#1e2434] text-gray-300 space-y-2">
              <div className="flex items-center justify-between">
                <span>Command palette</span>
                <span><kbd className="px-2 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+P</kbd></span>
              </div>
              <div className="flex items-center justify-between">
                <span>Model switcher</span>
                <span><kbd className="px-2 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+M</kbd></span>
              </div>
              <div className="flex items-center justify-between">
                <span>Sessions</span>
                <span><kbd className="px-2 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+R</kbd></span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#1e2434]">
            <Link
              href="/features"
              className="text-sm font-medium text-emerald-400 hover:underline inline-flex items-center gap-1.5"
            >
              Explore CLI capabilities
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Card>

        <Card
          variant="default"
          className="lg:col-span-4 p-6 flex flex-col justify-between"
        >
          <div>
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <Workflow className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-2">
              Local Tools
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Read, search with ripgrep, patch files, and run shell commands — each tool call visible and confirmable.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
          >
            Inspect tool catalog
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Card>

        <Card
          variant="default"
          className="lg:col-span-4 p-6 flex flex-col justify-between"
        >
          <div>
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-2">
              Context &amp; Checkpoints
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Automatic compaction, checkpoints, rewind, and local session search keep long-running work on track.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
          >
            Explore context lifecycle
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Card>

        <Card
          variant="default"
          className="lg:col-span-4 p-6 flex flex-col justify-between"
        >
          <div>
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <Shield className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-2">
              Trust &amp; Approval
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Folder trust, four approval modes, policy rules, hooks, and optional Seatbelt or container sandboxing.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
          >
            Review guardrails
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Card>
      </div>
    </Section>
  );
}