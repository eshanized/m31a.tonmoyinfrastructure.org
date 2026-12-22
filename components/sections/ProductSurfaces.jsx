'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Network, Send, Terminal, Cpu, History, Users, Code2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import Counter from '@/components/fx/Counter';
import { siteConfig } from '@/lib/site-config';

const IMPACT_NODES = [
  {
    id: 'about',
    depth: 'target',
    file: 'packages/cli/src/commands/about.ts',
    short: 'about.ts',
    callers: 'Root edited module',
    risk: 12,
    riskLabel: 'LOW · 12/100',
    lcov: 68.4,
    lcovLabel: '68.4%',
    note: 'Direct AST exports checked before applying edits.',
    x: 50,
    y: 50,
  },
  {
    id: 'handler',
    depth: 'depth 1',
    file: 'acpCommandHandler.ts',
    short: 'acpCommandHandler.ts',
    callers: '1 direct caller',
    risk: 28,
    riskLabel: 'LOW · 28/100',
    lcov: 51.2,
    lcovLabel: '51.2%',
    note: 'Command dispatcher invoking the about handler directly.',
    x: 78,
    y: 22,
  },
  {
    id: 'session',
    depth: 'depth 2',
    file: 'acpSession.ts',
    short: 'acpSession.ts',
    callers: '27 transitive callers',
    risk: 46,
    riskLabel: 'MEDIUM · 46/100',
    lcov: 42.85,
    lcovLabel: '42.85%',
    note: 'Core ACP session bridge referenced by 27 callers across the CLI.',
    x: 78,
    y: 77,
  },
  {
    id: 'entrypoint',
    depth: 'depth 6',
    file: 'packages/cli/src/m31a.tsx',
    short: 'm31a.tsx',
    callers: 'Entrypoint boundary',
    risk: 19,
    riskLabel: 'UNMEASURED',
    lcov: 0,
    lcovLabel: 'Unmeasured',
    note: 'Kept distinct from 0% coverage so unmeasured files are never misreported.',
    x: 20,
    y: 84,
  },
  {
    id: 'agents',
    num: '05',
    icon: Users,
    title: 'Specialist Agents & Worktrees',
    badge: '/agents · --worktree',
    description:
      'Delegate focused investigation or implementation to specialist subagents and isolated Git worktree teams.',
    highlights: [
      'List, enable, or disable specialist agents via /agents',
      'Experimental agent teams coordinate parallel work in Git worktrees',
      'Nested delegation limits keep tool and workspace boundaries clear',
    ],
    snippet: 'm31a --worktree\n/agents',
    linkText: 'Explore agents & teams',
    linkHref: '/features#agents',
    isExternal: false,
  },
  {
    id: 'lsp',
    num: '06',
    icon: Code2,
    title: 'Native LSP & Browser Agent',
    badge: 'lsp · web_fetch',
    description:
      'Connect installed language servers for diagnostics and call hierarchies, or automate Chrome via isolated DevTools.',
    highlights: [
      'Diagnostics, definitions, references, and rename previews via lsp',
      'Experimental Chrome Browser Agent with explicit domain allowlists',
      'Local voice dictation via whisper-stream (/voice)',
    ],
    snippet: 'm31a "Check LSP diagnostics and fix errors"',
    linkText: 'Explore local tools',
    linkHref: '/features#exploration',
    isExternal: false,
  },
];

const SECONDARY_SURFACES = [
  {
    id: 'cli',
    num: '01',
    icon: Terminal,
    title: 'M31A CLI & Ink TUI',
    badge: 'terminal interface',
    description:
      'Interactive React/Ink terminal UI paired with a yargs CLI, bundled Cascadia Mono NF font, and 7 built-in model providers.',
    highlights: [
      'Runtime provider switching via /auth and /model',
      'History V2 checkpoints, /resume, /rewind, and /opencode import',
      'Native .msi, .exe, .dmg, .pkg, .deb, .rpm, Arch, and Chocolatey',
    ],
    snippet: 'npx m31a\nm31a -m nvidia/nemotron-3-ultra-550b-a55b',
    linkText: 'Explore CLI features',
    linkHref: '/features',
    isExternal: false,
  },
  {
    id: 'history',
    num: '02',
    icon: History,
    title: 'History V2 & OpenCode Import',
    badge: '/resume · /rewind',
    description:
      'Branch-aware SQLite session history, checkpoints, conversation rewind, and clean OpenCode session continuation.',
    highlights: [
      'Branch-aware /resume browser and /rewind checkpoints',
      'Continue supported OpenCode sessions via /opencode',
      'Automatic context compression preserving clarification answers',
    ],
    snippet: 'm31a --resume latest\n/rewind',
    linkText: 'Explore session history',
    linkHref: '/features#sessions',
    isExternal: false,
  },
  {
    id: 'remote',
    num: '03',
    icon: Send,
    title: 'Telegram Remote Assistant',
    badge: 'm31a remote',
    description:
      'Trigger tasks, inspect workspace status, and approve or deny tool calls from Telegram while source code, shell runs, and keys stay local.',
    highlights: [
      'Telegram Serverless (tgcloud) or Self-Hosted Cloud Relay',
      '256-bit gateway secret + explicit local workspace allowlist',
      'Inline approve / deny and /pair, /new, /status, /cancel, /model',
    ],
    snippet: 'm31a remote setup\nm31a remote connect',
    linkText: 'Read remote guide',
    linkHref: siteConfig.links.telegramGuide,
    isExternal: true,
  },
  {
    id: 'headless',
    num: '04',
    icon: Cpu,
    title: 'Headless, CI, ACP & Hub',
    badge: 'automation · acp',
    description:
      'Run the same core runtime non-interactively in CI pipelines, recurring local schedules, or editor integrations over ACP stdio.',
    highlights: [
      '-p / --prompt with text, JSON, or stream-json events',
      'm31a --acp JSON-RPC stdio bridge + native LSP tool',
      'm31a hub & m31a schedule for background automation',
    ],
    snippet: 'm31a -p "Review the diff" --output-format json\nm31a --acp',
    linkText: 'Read headless tutorial',
    linkHref: `${siteConfig.links.docs}docs/tutorials/headless-ci`,
    isExternal: true,
  },
  {
    id: 'agents',
    num: '05',
    icon: Users,
    title: 'Specialist Agents & Worktrees',
    badge: '/agents · --worktree',
    description:
      'Delegate focused investigation or implementation to specialist subagents and isolated Git worktree teams.',
    highlights: [
      'List, enable, or disable specialist agents via /agents',
      'Experimental agent teams coordinate parallel work in Git worktrees',
      'Nested delegation limits keep tool and workspace boundaries clear',
    ],
    snippet: 'm31a --worktree\n/agents',
    linkText: 'Explore agents & teams',
    linkHref: '/features#agents',
    isExternal: false,
  },
  {
    id: 'lsp',
    num: '06',
    icon: Code2,
    title: 'Native LSP & Browser Agent',
    badge: 'lsp · web_fetch',
    description:
      'Connect installed language servers for diagnostics and call hierarchies, or automate Chrome via isolated DevTools.',
    highlights: [
      'Diagnostics, definitions, references, and rename previews via lsp',
      'Experimental Chrome Browser Agent with explicit domain allowlists',
      'Local voice dictation via whisper-stream (/voice)',
    ],
    snippet: 'm31a "Check LSP diagnostics and fix errors"',
    linkText: 'Explore local tools',
    linkHref: '/features#exploration',
    isExternal: false,
  },
];

function ImpactMap() {
  const [active, setActive] = useState(IMPACT_NODES[2]);
  const center = IMPACT_NODES[0];

  return (
    <div className="relative min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#27272a] pb-2.5 font-mono text-[11px] text-[#a1a1aa]">
        <span className="truncate text-[#f4f4f5]">/impact explain packages/cli/src/commands/about.ts</span>
        <span className="tabular-nums text-[#fbbf24]">{active.riskLabel}</span>
      </div>

      <div className="impact-stage">
        <div className="impact-ring" style={{ '--ring-size': '38%' }} />
        <div className="impact-ring impact-ring--dashed" style={{ '--ring-size': '64%' }} />
        <div className="impact-ring" style={{ '--ring-size': '88%' }} />
        <div className="impact-sweep" aria-hidden="true" />

        <svg
          className="impact-crosshair absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.15" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.15" />
          {IMPACT_NODES.slice(1).map((node) => (
            <line
              key={node.id}
              x1={center.x}
              y1={center.y}
              x2={node.x}
              y2={node.y}
              stroke={active.id === node.id ? 'rgba(138,180,248,0.9)' : 'rgba(161,161,170,0.28)'}
              strokeWidth="0.45"
              strokeDasharray={active.id === node.id ? '1.5 1.5' : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {IMPACT_NODES.map((node) => {
          const isActive = active.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActive(node)}
              aria-pressed={isActive}
              aria-label={`${node.depth}: ${node.file}, ${node.riskLabel}, ${node.lcovLabel} coverage`}
              className="impact-node"
              data-active={isActive}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span className="impact-node-dot" aria-hidden="true" />
              <span className="min-w-0 truncate">{node.short}</span>
              <span className="ml-1 hidden shrink-0 tabular-nums opacity-70 sm:inline">
                {node.depth}
              </span>
            </button>
          );
        })}

        <span className="coordinate absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[3.25rem] text-[#a1a1aa]">
          search radius · 28 files
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#27272a] bg-[#27272a] sm:grid-cols-3">
        <div className="bg-[#18181b] p-3.5">
          <div className="font-mono text-[10px] text-[#a1a1aa]">affected files</div>
          <div className="mt-1 font-display text-2xl text-[#f4f4f5] tabular-nums"><Counter value={28} /></div>
        </div>
        <div className="bg-[#18181b] p-3.5">
          <div className="font-mono text-[10px] text-[#a1a1aa]">lcov measured</div>
          <div className="mt-1 font-display text-2xl text-[#34a853] tabular-nums"><Counter value={42.85} decimals={2} suffix="%" /></div>
        </div>
        <div className="bg-[#18181b] p-3.5">
          <div className="font-mono text-[10px] text-[#a1a1aa]">{active.depth} · risk</div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#27272a]">
            <div
              className={`h-full rounded-full transition-[width] duration-500 ${active.risk >= 40 ? 'bg-[#ea4335]' : 'bg-[#34a853]'}`}
              style={{ width: `${Math.max(4, active.risk)}%` }}
            />
          </div>
          <div className="mt-1.5 font-mono text-[10px] text-[#d4d4d8]">{active.note}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProductSurfaces() {
  return (
    <section id="surfaces" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-24 lg:px-10">
        <SectionHeading
          index="03"
          label="platform / capabilities"
          title="One core runtime, every way you work"
          description="Use M31A interactively in the Ink TUI, delegate to specialist agents in Git worktrees, connect native LSP and MCP tools, automate in headless CI, or approve actions from Telegram."
          action={
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-accent"
            >
              Explore all capabilities
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          }
        />

        <Reveal className="mt-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-border bg-surface-muted lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between gap-6 border-b border-border p-6 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="default" size="sm" icon={Network}>
                    @m31a/core · impact
                  </Badge>
                  <span className="font-mono text-[11px] text-foreground-subtle">deterministic + AI analyst</span>
                </div>

                <h3 className="max-w-sm font-display text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-3xl">
                  M31A Impact Engine
                </h3>

                <p className="max-w-md text-sm leading-relaxed text-foreground-muted">
                  A checksum-verified <span className="font-mono text-foreground">SemanticDependencyGraph</span>{' '}
                  indexes TypeScript ASTs, JSON manifests, and Python modules, maps LCOV line hits, and
                  lets you ask natural-language follow-up questions with <code className="font-mono text-foreground">/impact</code>.
                </p>

                <ul className="space-y-2.5 border-t border-border pt-4">
                  {[
                    '/impact runs deterministic engine first, then AI assessment (--json for raw)',
                    'impact_analysis available even in read-only plan mode',
                    'Bounded dependency checks prevent unsafe parallel agent_team runs',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground-muted">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" strokeWidth={1.6} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                  {[
                    ['affected', '28 files'],
                    ['max depth', '6'],
                    ['lcov', '42.85%'],
                    ['index', '38ms'],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-surface px-3 py-2.5">
                      <div className="font-mono text-[10px] text-foreground-subtle">{label}</div>
                      <div className="mt-0.5 font-mono text-xs font-medium tabular-nums text-foreground">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 rounded-xl border border-border bg-surface p-4 font-mono text-[11px]">
                  <div className="flex items-center justify-between gap-2 text-foreground-subtle">
                    <span>traversal · about.ts</span>
                    <span className="text-success">depth-bounded</span>
                  </div>
                  {[
                    ['depth 0', 'about.ts', 'target'],
                    ['depth 1', 'acpCommandHandler.ts', '1 caller'],
                    ['depth 2', 'acpSession.ts', '27 callers'],
                    ['depth 6', 'm31a.tsx', 'entrypoint'],
                  ].map(([depth, file, meta]) => (
                    <div key={depth} className="flex items-baseline justify-between gap-2">
                      <span className="w-16 shrink-0 text-foreground-subtle">{depth}</span>
                      <span className="min-w-0 flex-1 truncate text-foreground">{file}</span>
                      <span className="shrink-0 text-foreground-subtle">{meta}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-success">
                  <span className="status-dot" aria-hidden="true" />
                  graph indexed · 38ms
                </span>
                <span className="font-mono text-[11px] text-foreground-subtle">read-only</span>
              </div>
            </div>

            <div className="min-w-0 bg-[#111113] p-5 text-[#f4f4f5] sm:p-8 lg:col-span-6 lg:p-10">
              <ImpactMap />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECONDARY_SURFACES.map((surface, index) => {
            const Icon = surface.icon;
            return (
              <Reveal key={surface.id} delay={index * 70} className="min-w-0">
                <div className="flex h-full flex-col justify-between gap-6 rounded-[20px] border border-border bg-surface-muted p-6 transition-colors hover:border-border-strong">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-foreground-subtle">
                        {surface.num} / {surface.badge}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground">
                        <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-foreground">
                      {surface.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground-muted">
                      {surface.description}
                    </p>

                    <ul className="space-y-2 border-t border-border pt-3.5">
                      {surface.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-xs leading-relaxed text-foreground-muted">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" strokeWidth={1.6} aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <pre className="overflow-x-auto whitespace-pre rounded-xl border border-[#27272a] bg-[#111113] p-3.5 font-mono text-[11px] leading-relaxed text-[#d4d4d8]">
                      <code>{surface.snippet}</code>
                    </pre>

                    {surface.isExternal ? (
                      <a
                        href={surface.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {surface.linkText}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={surface.linkHref}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {surface.linkText}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
