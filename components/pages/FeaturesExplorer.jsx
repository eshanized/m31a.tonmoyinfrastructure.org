'use client';

import { useState } from 'react';
import { Check, ArrowRight, Network, Cpu, Send, Terminal, History, Shield, Layers, Package, FolderKanban } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';

const FEATURES = [
  {
    id: 'impact',
    group: 'intelligence',
    icon: Network,
    title: 'M31A Impact Static Dependency Engine',
    module: '@m31a/core · impact',
    tag: 'Code intelligence',
    description:
      'Builds a checksum-verified local dependency graph (SemanticDependencyGraph) using TypeScript AST analysis, JSON manifest parsing, and Python lexical extraction, pairing deterministic analysis with AI investigation and LCOV coverage.',
    capabilities: [
      '/impact runs deterministic engine first, then AI assessment (--json for raw)',
      'impact_analysis agent tool available in default and read-only plan modes',
      'Maps coverage/lcov.info line hits onto affected files and symbols',
      'Bounded dependency checks prevent unsafe parallel agent_team tasks',
    ],
    command: '/impact explain packages/cli/src/commands/about.ts',
  },
  {
    id: 'space',
    group: 'intelligence',
    icon: FolderKanban,
    title: 'Engineering Workspace (.m31a/.space/)',
    module: '@m31a/core · space',
    tag: 'Project memory',
    description:
      'Keep charters, technical requirements, architecture notes, ADRs, milestones, Work Packages, and validation fingerprints in one repository-backed workspace.',
    capabilities: [
      'm31a space discover, init, status, consistency, and stale',
      '/space TUI views: Overview, Specs & ADRs, Delivery & Tasks, Quality',
      'Detects stale validation automatically after code changes',
      'Explicit NEEDS_CLARIFICATION subagent handoffs via ClarificationHandoffRegistry',
    ],
    command: 'm31a space init --depth standard',
  },
  {
    id: 'providers',
    group: 'providers',
    icon: Cpu,
    title: 'Multi-Provider Inference & Web Retrieval',
    module: '@m31a/core · providers',
    tag: 'Models & web',
    description:
      'Provider-aware routing across NVIDIA NIM, Groq, OpenRouter (with live quota & RPM telemetry), TokenRouter, OrcaRouter, Cloudflare Workers AI, and custom OpenAI-compatible endpoints, plus independent embedding config and Lightpanda web_fetch.',
    capabilities: [
      'Interactive /auth and /model browsing with fuzzy search and provider switching',
      'm31a models list discovers models across all configured providers',
      'Independent embedding provider settings (M31A_EMBEDDING_PROVIDER / MODEL)',
      'Lightpanda web_fetch rendering + experimental Chrome Browser Agent',
    ],
    command: 'm31a models list',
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
    id: 'exploration',
    group: 'intelligence',
    icon: Terminal,
    title: 'Codebase Exploration, Native LSP & Voice',
    module: '@m31a/core · tools',
    tag: 'Local tools',
    description:
      'Read, search, and modify real code with ripgrep grep_search, glob, apply_patch, native LSP diagnostics/call hierarchies, and optional local whisper.cpp voice dictation.',
    capabilities: [
      'list_directory, glob, grep_search, read_file, and read_many_files',
      'write_file, replace, and apply_patch for multi-file changes',
      'Native LSP client: diagnostics, definitions, references, call hierarchies',
      'Experimental local voice dictation via whisper-stream',
    ],
    command: 'm31a "Add a health endpoint and run the tests"',
  },
  {
    id: 'sessions',
    group: 'intelligence',
    icon: History,
    title: 'History V2 & OpenCode Continuation',
    module: '@m31a/core · context',
    tag: 'Long-running work',
    description:
      'Branch-aware SQLite session history, checkpoints, rewind, automatic context compression preserving <clarification_state>, and safe OpenCode session discovery and import.',
    capabilities: [
      'Branch-aware /resume session browser and /rewind conversation branching',
      'Continue supported OpenCode sessions in M31A via /opencode',
      'Automatic context compression preserving goals and clarification answers',
      'Workspace instructions from M31A.md and --include-directories',
    ],
    command: 'm31a --resume latest',
  },
  {
    id: 'isolation',
    group: 'guardrails',
    icon: Shield,
    title: 'Approval Modes, Worktrees & Sandboxing',
    module: '@m31a/cli · policy',
    tag: 'Guardrails',
    description:
      'Every tool call passes workspace trust, approval-mode, and policy checks, with git worktrees, macOS Seatbelt, fail-closed Windows AppContainer, or persistent Docker/Podman/LXC containers.',
    capabilities: [
      'Four approval modes: default, auto_edit, yolo, and plan',
      'Windows AppContainer + Firewall denial (fails closed on enforcement error)',
      'macOS Seatbelt profiles: permissive, restrictive, and strict',
      'Docker/Podman/LXC containers with persistent ~/.m31a/sandbox-runtime',
    ],
    command: 'm31a --worktree --sandbox',
  },
  {
    id: 'headless',
    group: 'automation',
    icon: Layers,
    title: 'Headless CI, ACP, MCP & Skills',
    module: '@m31a/cli · extensions',
    tag: 'Automation',
    description:
      'Run the same agent from CI scripts, over ACP stdio with multi-provider auth, or via recurring local hub schedules, extended with MCP servers, grouped SKILL.md workflows, and JSON lifecycle hooks.',
    capabilities: [
      '-p / --prompt with text, JSON, or stream-json output formats',
      'm31a --acp JSON-RPC stdio bridge for editor clients',
      'm31a mcp, m31a skills, m31a hooks, and m31a extensions',
      'm31a hub and m31a schedule for background recurring runs',
    ],
    command: 'm31a -p "Review this diff for bugs" --output-format stream-json',
  },
  {
    id: 'installers',
    group: 'guardrails',
    icon: Package,
    title: 'MSI, Chocolatey, SEA & Cascadia Mono NF',
    module: 'packaging · sea',
    tag: 'Distribution',
    description:
      'Run with npx or npm on Node.js 20+, install via Chocolatey or Windows MSI, or download standalone OS-native packages with embedded Node.js SEA, ripgrep, and bundled Cascadia Mono NF font.',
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
  { id: 'intelligence', label: 'Intelligence & workspace' },
  { id: 'providers', label: 'Providers & web' },
  { id: 'automation', label: 'Remote & CI/ACP' },
  { id: 'guardrails', label: 'Guardrails & packaging' },
];

export default function FeaturesExplorer() {
  const [group, setGroup] = useState('all');
  const visible = group === 'all' ? FEATURES : FEATURES.filter((f) => f.group === group);

  return (
    <div className="panel ticked overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sticky Left Rail: night signal console with filter & subsystem index */}
        <aside className="lg:col-span-3 lg:border-r lg:border-border-dark bg-background-dark p-5 text-foreground sm:p-6 space-y-6">
          <div className="lg:sticky lg:top-20 space-y-6">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] text-signal">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                filter by domain
              </p>
              <div className="flex flex-wrap lg:flex-col gap-1.5" role="group" aria-label="Filter capabilities">
                {GROUPS.map((g) => {
                  const active = g.id === group;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGroup(g.id)}
                      aria-pressed={active}
                      className={`px-3 py-2 rounded text-xs font-medium text-left transition-colors border ${
                        active
                          ? 'bg-signal text-[rgb(var(--primary-foreground))] border-signal'
                          : 'bg-surface-dark border-border-dark text-foreground-muted hover:text-foreground hover:border-border-strong'
                      }`}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:block pt-4 border-t border-border-dark space-y-2">
              <p className="text-xs font-mono text-foreground-subtle mb-2">Index ({visible.length})</p>
              <nav className="space-y-1" aria-label="Subsystem index">
                {visible.map((f, i) => (
                  <a
                    key={f.id}
                    href={`#${f.id}`}
                    className="flex items-center gap-2 text-xs text-foreground-muted hover:text-signal py-1 transition-colors"
                  >
                    <span className="font-mono text-foreground-subtle tabular-nums">0{i + 1}</span>
                    <span className="truncate">{f.tag}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Right: Exposed Hairline Subsystem Specifications */}
        <div className="lg:col-span-9 divide-y divide-border border-t lg:border-t-0 border-border">
          {visible.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <article
                key={feat.id}
                id={feat.id}
                className="relative overflow-hidden p-6 sm:p-8 lg:p-10 space-y-5 scroll-mt-24"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8rem] leading-none tracking-[-0.06em] text-foreground/[0.04]"
                >
                  0{idx + 1}
                </span>
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-accent tabular-nums">0{idx + 1}</span>
                    <Icon className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <Badge variant="accent" size="sm">{feat.tag}</Badge>
                    <span className="text-xs font-mono text-foreground-subtle">{feat.module}</span>
                  </div>

                  <div className="rounded-[6px] bg-background-dark border border-border-dark px-3 py-1.5 font-mono text-xs text-signal max-w-full overflow-x-auto self-start xl:self-auto">
                    <span className="whitespace-nowrap">$ {feat.command}</span>
                  </div>
                </div>

                <div className="max-w-3xl">
                  <h2 className="text-xl sm:text-2xl font-display font-medium text-foreground mb-2">
                    {feat.title}
                  </h2>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {feat.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-foreground bg-surface p-3 rounded-large border border-border"
                    >
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}

          <div className="p-6 sm:p-10 bg-background-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-1">
                Ready to run M31A in your repository
              </h3>
              <p className="text-sm text-foreground-muted max-w-xl">
                Launch immediately with npx m31a, download a native OS installer, or browse the full CLI reference.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                href={`${siteConfig.links.docs}docs/getting-started/quickstart`}
                target="_blank"
                rel="noopener noreferrer"
                variant="accent"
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
      </div>
    </div>
  );
}
