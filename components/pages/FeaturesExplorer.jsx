'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, ArrowRight, Network, Cpu, Send, Terminal, History, Shield, Layers, Package, Users } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';

const FEATURES = [
  {
    id: 'tui',
    group: 'intelligence',
    icon: Terminal,
    title: 'Interactive Ink TUI, Native LSP & Local Tools',
    module: '@m31a/cli · tools',
    tag: 'Core terminal',
    description:
      'Work directly in your repository with ripgrep search, multi-file patch editing, native Language Server Protocol diagnostics and call hierarchies, Chrome Browser Agent automation, and optional local voice dictation.',
    capabilities: [
      'list_directory, glob, grep_search, read_file, and apply_patch',
      'Native LSP client: diagnostics, definitions, references, call hierarchies',
      'Experimental Chrome Browser Agent + Lightpanda web_fetch',
      'Local voice dictation via whisper-stream (/voice)',
    ],
    command: 'm31a "Explain how authentication works in this repo"',
  },
  {
    id: 'agents',
    group: 'automation',
    icon: Users,
    title: 'Specialist Subagents & Git Worktree Teams',
    module: '@m31a/core · agents',
    tag: 'Delegation',
    description:
      'Delegate focused codebase investigation, CLI help, or bounded implementation to specialist subagents—or coordinate experimental agent teams across isolated Git worktrees.',
    capabilities: [
      'Manage registered specialist agents with /agents',
      'Bounded delegation preserves tool and workspace boundaries',
      'Experimental agent teams coordinate parallel tasks with Git worktrees',
      'Start an isolated session anytime with m31a --worktree',
    ],
    command: 'm31a --worktree',
  },
  {
    id: 'providers',
    group: 'providers',
    icon: Cpu,
    title: 'Multi-Provider Inference (7+ Built-In Providers)',
    module: '@m31a/core · providers',
    tag: 'Models & web',
    description:
      'Switch seamlessly across NVIDIA NIM (default), Groq, OpenRouter (with live quota & RPM telemetry), TokenRouter, OrcaRouter, RapidRouter, Cloudflare Workers AI, and custom OpenAI-compatible endpoints.',
    capabilities: [
      'Interactive /auth and /model browsing with fuzzy search and provider switching',
      'm31a models list discovers models across all configured providers',
      'Independent embedding provider settings (M31A_EMBEDDING_PROVIDER / MODEL)',
      'Custom OpenAI-compatible endpoints via M31A_PROVIDER_*',
    ],
    command: 'm31a models list',
  },
  {
    id: 'sessions',
    group: 'intelligence',
    icon: History,
    title: 'Session Recovery, Rewind & OpenCode Continuation',
    module: '@m31a/core · context',
    tag: 'Long-running work',
    description:
      'Branch-aware SQLite session history, checkpoints, conversation rewind, interrupted-turn recovery, and safe OpenCode session discovery and import.',
    capabilities: [
      'Branch-aware /resume session browser and /rewind conversation branching',
      'Continue supported OpenCode sessions in M31A via /opencode',
      'Automatic context compression preserving goals and clarification answers',
      'Workspace instructions from M31A.md and --include-directories',
    ],
    command: 'm31a --resume latest',
  },
  {
    id: 'impact',
    group: 'intelligence',
    icon: Network,
    title: 'M31A Impact Static Dependency Analysis',
    module: '@m31a/core · impact',
    tag: 'Code intelligence',
    description:
      'Builds a local dependency graph across TypeScript/JavaScript ASTs, JSON manifests, and Python modules, pairing deterministic analysis with AI assessment and LCOV execution coverage.',
    capabilities: [
      '/impact runs deterministic engine first, then AI assessment (--json for raw)',
      'impact_analysis agent tool available in default and read-only plan modes',
      'Maps coverage/lcov.info line hits onto affected files and symbols',
      'Keeps unmeasured targets distinct from 0% coverage',
    ],
    command: '/impact explain packages/cli/src/commands/about.ts',
  },
  {
    id: 'remote',
    group: 'automation',
    icon: Send,
    title: 'Telegram Remote Assistant',
    module: 'm31a remote',
    tag: 'Remote control',
    description:
      'Control your local workspace agent from a private Telegram chat while source code, shell execution, sandboxes, transcripts, and LLM API keys stay strictly on your workstation.',
    capabilities: [
      'Guided onboarding with m31a remote setup and a 256-bit gateway secret',
      'Telegram Serverless (tgcloud) or Self-Hosted Cloud Relay (m31a remote connect)',
      'Streams ACP progress and inline Approve / Deny tool call buttons',
      'Manage sessions with /pair, /new, /status, /cancel, and /model',
    ],
    command: 'm31a remote setup && m31a remote connect',
  },
  {
    id: 'isolation',
    group: 'guardrails',
    icon: Shield,
    title: 'Workspace Trust, Approval Modes & Sandboxing',
    module: '@m31a/cli · policy',
    tag: 'Guardrails',
    description:
      'Every tool call passes workspace trust, approval-mode, and policy checks, with macOS Seatbelt, fail-closed Windows AppContainer, or persistent Docker/Podman/LXC containers.',
    capabilities: [
      'Four approval modes: default, auto_edit, plan, and yolo',
      'Windows AppContainer + Firewall denial (fails closed on enforcement error)',
      'macOS Seatbelt profiles: permissive, restrictive, and strict',
      'Docker/Podman/LXC containers with persistent ~/.m31a/sandbox-runtime',
    ],
    command: 'm31a --approval-mode plan',
  },
  {
    id: 'headless',
    group: 'automation',
    icon: Layers,
    title: 'Headless CI, Hub, Schedule, MCP, Skills & ACP',
    module: '@m31a/cli · automation',
    tag: 'Automation',
    description:
      'Run headlessly from CI scripts with JSON/stream-json output, expose an ACP stdio server for editors, run recurring background jobs via hub/schedule, or connect MCP servers, Skills, and hooks.',
    capabilities: [
      '-p / --prompt with text, JSON, or stream-json output formats',
      'm31a --acp JSON-RPC stdio bridge for editor clients',
      'm31a mcp, m31a skills, m31a hooks, and m31a connect',
      'm31a hub and m31a schedule for background recurring runs',
    ],
    command: 'm31a -p "Review this diff for bugs" --output-format stream-json',
  },
  {
    id: 'installers',
    group: 'guardrails',
    icon: Package,
    title: 'npm, npx & Native OS Installers',
    module: 'packaging · sea',
    tag: 'Distribution',
    description:
      'Use the official cross-platform installers (/install), run instantly with npx m31a on Node.js 22+, install via npm or Chocolatey, or download standalone OS-native packages with embedded Node.js SEA and SHA256SUMS verification.',
    capabilities: [
      'npx m31a, npm install --global m31a, and choco install m31a',
      'Windows x64 .msi installer, standalone .exe, and portable .zip',
      'macOS Apple Silicon & Intel (.dmg, .pkg, .tar.gz)',
      'Linux x86_64 & ARM64 (.deb, .rpm, Arch .pkg.tar.zst) with SHA256SUMS',
    ],
    command: 'npx m31a',
  },
];

const GROUPS = [
  { id: 'all', label: 'All subsystems' },
  { id: 'intelligence', label: 'Intelligence & sessions' },
  { id: 'providers', label: 'Providers & web' },
  { id: 'automation', label: 'Remote & CI/ACP' },
  { id: 'guardrails', label: 'Guardrails & packaging' },
];

export default function FeaturesExplorer() {
  const [group, setGroup] = useState('all');
  const visible = group === 'all' ? FEATURES : FEATURES.filter((f) => f.group === group);
  const [featured, ...rest] = visible;
  const FeaturedIcon = featured?.icon;

  return (
    <div className="space-y-8">
      {/* Top Horizontal Domain Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter capabilities">
          {GROUPS.map((g) => {
            const active = g.id === group;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroup(g.id)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-foreground-subtle tabular-nums">
          {visible.length} {visible.length === 1 ? 'subsystem' : 'subsystems'}
        </span>
      </div>

      {/* Lead Spotlight Card */}
      {featured && (
        <article
          id={featured.id}
          className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-border bg-surface-muted lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {FeaturedIcon && <FeaturedIcon className="h-4 w-4 text-foreground" strokeWidth={1.6} aria-hidden="true" />}
                <Badge variant="default" size="sm">{featured.tag}</Badge>
                <span className="font-mono text-xs text-foreground-subtle">{featured.module}</span>
              </div>

              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                {featured.title}
              </h2>

              <p className="text-sm leading-relaxed text-foreground-muted sm:text-[15px]">
                {featured.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {featured.capabilities.map((cap, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={1.6} aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#27272a] bg-[#111113] px-4 py-3 font-mono text-xs text-[#f4f4f5]">
              <span className="whitespace-nowrap">$ {featured.command}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center border-t border-border bg-[#111113] p-6 sm:p-8 lg:col-span-6 lg:border-l lg:border-t-0">
            <div className="overflow-hidden rounded-xl border border-[#27272a]">
              <Image
                src={
                  featured.id === 'providers'
                    ? '/images/model-providers.png'
                    : featured.id === 'impact'
                      ? '/images/impact.png'
                      : '/images/start-screen.png'
                }
                alt={featured.title}
                width={1920}
                height={1080}
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-[#a1a1aa]">
              Captured from M31A Ink Terminal UI
            </p>
          </div>
        </article>
      )}

      {/* 2-Column Bento Grid for Remaining Subsystems */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <article
                key={feat.id}
                id={feat.id}
                className="flex flex-col justify-between gap-6 rounded-[22px] border border-border bg-surface-muted p-6 transition-colors hover:border-border-strong sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs tabular-nums text-foreground-subtle">
                        0{idx + 2}
                      </span>
                      <Badge variant="default" size="sm">{feat.tag}</Badge>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground">
                      <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                      {feat.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {feat.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-border pt-4">
                    {feat.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" strokeWidth={1.6} aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="overflow-x-auto rounded-xl border border-[#27272a] bg-[#111113] px-3.5 py-2.5 font-mono text-[11px] text-[#f4f4f5]">
                  <span className="whitespace-nowrap">$ {feat.command}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom CTA Banner */}
      <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-border bg-surface-muted p-7 sm:p-10 md:flex-row md:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">
            Ready to run M31A in your repository
          </h3>
          <p className="mt-1 max-w-xl text-sm text-foreground-muted">
            Launch immediately with npx m31a, download a native OS installer, or browse the full CLI reference.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Button
            href={`${siteConfig.links.docs}docs/getting-started/quickstart`}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
          >
            Quickstart guide
          </Button>
          <Button
            href={`${siteConfig.links.docs}docs/reference/cli`}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="md"
          >
            CLI reference
          </Button>
        </div>
      </div>
    </div>
  );
}
