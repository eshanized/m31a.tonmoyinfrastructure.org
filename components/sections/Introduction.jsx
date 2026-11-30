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
      <div className="max-w-3xl mb-10 md:mb-12">
        <Badge variant="default" className="mb-3">
          Architecture
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
          Agentic coding in your terminal.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-foreground-muted leading-relaxed text-balance">
          M31A is a TypeScript monorepo using npm workspaces. A single core runtime powers the interactive TUI, headless mode, and editor integrations — with explicit controls at every step.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        <Card
          variant="default"
          className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between bg-surface border border-border"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-medium text-accent px-2 py-0.5 rounded bg-accent-subtle">
                @m31a/core
              </span>
              <Cpu className="w-4 h-4 text-foreground-muted" />
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-2">
              Core Agent Runtime
            </h3>

            <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed mb-6">
              The agent loop, NVIDIA NIM client, prompt construction, typed tools, policies, hooks, skills, and services. Model output proposes tool calls — it never executes directly.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
              <div className="p-3 rounded-md bg-surface-muted border border-border/50">
                <span className="text-xs font-medium text-foreground block">
                  One Core, Several Front Ends
                </span>
                <span className="text-[11px] text-foreground-muted">
                  TUI, headless mode, and ACP share @m31a/core
                </span>
              </div>
              <div className="p-3 rounded-md bg-surface-muted border border-border/50">
                <span className="text-xs font-medium text-foreground block">
                  NIM Native
                </span>
                <span className="text-[11px] text-foreground-muted">
                  OpenAI-compatible endpoint and configurable thinking effort
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 flex items-center justify-between">
            <Link
              href="/architecture"
              className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
            >
              Explore the monorepo architecture
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>

        <Card
          variant="terminal"
          className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-medium text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-800">
                @m31a/cli
              </span>
              <Terminal className="w-4 h-4 text-emerald-400" />
            </div>

            <h3 className="text-lg font-semibold text-white mb-2">
              Ink Terminal UI
            </h3>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
              A full-screen React interface rendered through Ink: streaming transcripts, slash commands, a command palette, model switching, and session resume.
            </p>

            <div className="font-mono text-xs bg-[#090b10] p-3 rounded border border-[#1e2434] text-gray-300 space-y-1.5">
              <div className="flex items-center justify-between">
                <span>Command palette</span>
                <span><kbd className="px-1.5 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+P</kbd></span>
              </div>
              <div className="flex items-center justify-between">
                <span>Model switcher</span>
                <span><kbd className="px-1.5 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+M</kbd></span>
              </div>
              <div className="flex items-center justify-between">
                <span>Sessions</span>
                <span><kbd className="px-1.5 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+R</kbd></span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#1e2434]">
            <Link
              href="/features"
              className="text-xs font-medium text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              Explore CLI capabilities
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>

        <Card
          variant="default"
          className="md:col-span-4 p-5 flex flex-col justify-between bg-surface border border-border"
        >
          <div>
            <div className="w-7 h-7 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-3">
              <Workflow className="w-3.5 h-3.5" />
            </div>
            <h4 className="text-sm font-semibold text-foreground mb-1.5">
              Local Tools
            </h4>
            <p className="text-xs text-foreground-muted leading-relaxed">
              Read, search with ripgrep, patch files, and run shell commands — each tool call visible and confirmable.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
          >
            Inspect tool catalog →
          </Link>
        </Card>

        <Card
          variant="default"
          className="md:col-span-4 p-5 flex flex-col justify-between bg-surface border border-border"
        >
          <div>
            <div className="w-7 h-7 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-3">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <h4 className="text-sm font-semibold text-foreground mb-1.5">
              Context &amp; Checkpoints
            </h4>
            <p className="text-xs text-foreground-muted leading-relaxed">
              Automatic compaction, checkpoints, rewind, and local session search keep long-running work on track.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
          >
            Explore context lifecycle →
          </Link>
        </Card>

        <Card
          variant="default"
          className="md:col-span-4 p-5 flex flex-col justify-between bg-surface border border-border"
        >
          <div>
            <div className="w-7 h-7 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-3">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <h4 className="text-sm font-semibold text-foreground mb-1.5">
              Trust &amp; Approval
            </h4>
            <p className="text-xs text-foreground-muted leading-relaxed">
              Folder trust, four approval modes, policy rules, hooks, and optional Seatbelt or container sandboxing.
            </p>
          </div>
          <Link
            href="/features"
            className="mt-4 text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
          >
            Review guardrails →
          </Link>
        </Card>
      </div>
    </Section>
  );
}
