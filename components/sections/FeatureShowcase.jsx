import Link from 'next/link';
import {
  FileCode2,
  Database,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

export default function FeatureShowcase() {
  return (
    <Section id="features" spacing="default" background="surface">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Core Engines
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Built for real codebases.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          Every capability is available interactively in the terminal or headlessly in CI, through the same TypeScript core runtime.
        </p>
      </div>

      <div className="space-y-6">
        <div className="card p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 animate-entrance stagger-1">
          <div className="flex-1 space-y-4">
            <Badge variant="accent" className="badge-sm">
              @m31a/core · tools
            </Badge>
            <h3 className="text-lg md:text-xl font-display font-medium text-foreground">
              Explore and Edit Real Code
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              Search with ripgrep, discover files by glob, read targeted line ranges, and apply structured patches. Shell commands and background processes are first-class tools too.
            </p>
            <div className="p-4 rounded-md bg-surface-muted border border-border/50 text-sm text-foreground space-y-1">
              <span className="font-medium text-accent block">Example:</span>
              <p className="text-foreground-muted">
                One prompt leads to a plan, a reviewed patch, passing tests, and a checkpoint you can return to.
              </p>
            </div>
            <Link
              href={`${siteConfig.links.docs}docs/guides/tools`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Learn more about built-in tools
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="w-full lg:w-[48%] terminal-window p-4 font-mono text-xs text-gray-200 overflow-x-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#222838] text-gray-400">
              <span>m31a — interactive session</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="status-dot" style={{ width: 6, height: 6, boxShadow: '0 0 0 2px #0b0d14, 0 0 6px 2px #34d399' }} />
                READY
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="text-gray-200">$ m31a "Add a health endpoint and run the tests"</div>
              <div className="text-gray-400">◈ reading  packages/cli/src/m31a.tsx</div>
              <div className="text-amber-300">✎ patch    src/routes/health.ts</div>
              <div className="text-emerald-400">✓ 12 tests passed · 0 failed</div>
              <div className="text-gray-400">◆ checkpoint saved · 3 files changed</div>
            </div>
          </div>
        </div>

        <div className="card p-6 md:p-8 flex flex-col lg:flex-row-reverse items-center gap-8 animate-entrance stagger-2">
          <div className="flex-1 space-y-4">
            <Badge variant="default" className="badge-sm">
              @m31a/core · context
            </Badge>
            <h3 className="text-lg md:text-xl font-display font-medium text-foreground">
              Context That Keeps Up
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              Automatic compaction, checkpoints, rewind, and local session search let you work across long-running tasks without starting over.
            </p>
            <div className="p-4 rounded-md bg-surface-muted border border-border/50 text-sm text-foreground space-y-1">
              <span className="font-medium text-foreground block">Recovery:</span>
              <p className="text-foreground-muted">
                Jump back to a previous turn, resume the latest session, or search what the agent already learned in this repository.
              </p>
            </div>
            <Link
              href={`${siteConfig.links.docs}docs/concepts/context-lifecycle`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read the context lifecycle guide
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="w-full lg:w-[48%] terminal-window p-4 font-mono text-xs text-gray-300 overflow-x-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#222838] text-gray-400">
              <span>Session #02402e19</span>
              <span className="text-gray-400">128k context</span>
            </div>
            <div className="space-y-2">
              <div className="p-2 rounded bg-[#121622] border border-[#222838]">
                <div className="flex justify-between text-gray-200 font-medium">
                  <span>Compaction</span>
                  <span className="tabular-nums text-emerald-400">goals preserved</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-1 tabular-nums">
                  Decisions and modified files kept; older turns summarized.
                </div>
              </div>
              <div className="p-2 rounded bg-[#121622] border border-[#222838] opacity-75">
                <div className="flex justify-between text-gray-300">
                  <span>Checkpoint &amp; rewind</span>
                  <span className="tabular-nums">/rewind → turn 12</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-1 tabular-nums">
                  Local SQLite history; resume with m31a --resume latest.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 animate-entrance stagger-3">
          <div className="flex-1 space-y-4">
            <Badge variant="default" className="badge-sm">
              @m31a/core · policy
            </Badge>
            <h3 className="text-lg md:text-xl font-display font-medium text-foreground">
              Guardrails, Not Guesswork
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              A folder must be trusted before tools act freely. Approval modes, policy rules, hooks, and optional sandboxes bound what the agent can do.
            </p>
            <div className="p-4 rounded-md bg-surface-muted border border-border/50 text-sm text-foreground space-y-1">
              <span className="font-medium text-foreground block">Control:</span>
              <p className="text-foreground-muted">
                Choose default, auto_edit, yolo, or plan; risky commands still ask for confirmation under policy rules.
              </p>
            </div>
            <Link
              href={`${siteConfig.links.docs}docs/guides/sandboxing`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read the sandboxing guide
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="w-full lg:w-[48%] terminal-window p-4 font-mono text-xs text-gray-300 overflow-x-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#222838] text-gray-400">
              <span>Policy evaluation</span>
              <span className="text-gray-300">default mode</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="text-gray-300">? Trust this workspace? Yes</div>
              <div className="text-emerald-400">✓ run_shell_command: npm test → allow</div>
              <div className="text-amber-300">… apply_patch → awaiting approval</div>
              <div className="text-gray-400">✓ Sandbox: seatbelt-permissive-open</div>
            </div>
          </div>
        </div>

        <div className="card p-6 md:p-8 flex flex-col lg:flex-row-reverse items-center gap-8 animate-entrance stagger-4">
          <div className="flex-1 space-y-4">
            <Badge variant="default" className="badge-sm">
              @m31a/cli · headless
            </Badge>
            <h3 className="text-lg md:text-xl font-display font-medium text-foreground">
              From TUI to CI
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              The same agent runs non-interactively with text, JSON, or streaming JSON output — ready for automated review, triage, and documentation workflows.
            </p>
            <div className="p-4 rounded-md bg-surface-muted border border-border/50 text-sm text-foreground space-y-1">
              <span className="font-medium text-foreground block">Automation:</span>
              <p className="text-foreground-muted">
                Pipe structured events into your own tooling, or collect a final JSON result from a one-shot prompt.
              </p>
            </div>
            <Link
              href={`${siteConfig.links.docs}docs/tutorials/headless-ci`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read the headless CI tutorial
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="w-full lg:w-[48%] terminal-window p-4 font-mono text-xs text-gray-300 overflow-x-auto">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#222838] text-gray-400">
              <span>headless output</span>
              <span className="text-emerald-400">JSON</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="text-gray-200">$ m31a -p "Review the diff" --output-format json</div>
              <div className="text-gray-400">{'{'}</div>
              <div className="pl-4 text-emerald-400">"status": "success",</div>
              <div className="pl-4 text-gray-300">"findings": [],</div>
              <div className="pl-4 text-gray-300">"filesChanged": 3</div>
              <div className="text-gray-400">{'}'}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <Card variant="default" className="p-5">
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-1">
              MCP Servers
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed mb-3">
              Connect external tools, resources, and prompts through the Model Context Protocol.
            </p>
            <span className="text-xs font-mono text-foreground-subtle">
              @m31a/core · mcp
            </span>
          </Card>

          <Card variant="default" className="p-5">
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <FileCode2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-1">
              Skills &amp; Hooks
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed mb-3">
              Package repeatable workflows as SKILL.md files and react to lifecycle events with hooks.
            </p>
            <span className="text-xs font-mono text-foreground-subtle">
              @m31a/core · skills
            </span>
          </Card>

          <Card variant="default" className="p-5">
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <Database className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-1">
              Hub &amp; Scheduling
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed mb-3">
              Run recurring work through the local background daemon and manage scheduled agent runs.
            </p>
            <span className="text-xs font-mono text-foreground-subtle">
              @m31a/cli · services
            </span>
          </Card>

          <Card variant="default" className="p-5">
            <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
              <Cpu className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-base font-medium text-foreground mb-1">
              Devtools Inspector
            </h4>
            <p className="text-sm text-foreground-muted leading-relaxed mb-3">
              A dedicated workspace for inspecting developer tooling alongside the core runtime.
            </p>
            <span className="text-xs font-mono text-foreground-subtle">
              @m31a/devtools
            </span>
          </Card>
        </div>
      </div>
    </Section>
  );
}