'use client';

import { useState } from 'react';
import { ArrowRight, Check, Network, Send, Terminal, Cpu } from 'lucide-react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

const IMPACT_NODES = [
  {
    id: 'about',
    depth: 'target',
    file: 'packages/cli/src/commands/about.ts',
    callers: 'Root edited module',
    risk: 34,
    riskLabel: 'MEDIUM · 34/100',
    lcov: 68.4,
    lcovLabel: '68.4%',
    note: 'Direct AST exports checked before applying edits.',
  },
  {
    id: 'handler',
    depth: 'depth 1',
    file: 'acpCommandHandler.ts',
    callers: '1 direct caller',
    risk: 28,
    riskLabel: 'LOW · 28/100',
    lcov: 51.2,
    lcovLabel: '51.2%',
    note: 'Command dispatcher invoking about handler directly.',
  },
  {
    id: 'session',
    depth: 'depth 2',
    file: 'acpSession.ts',
    callers: '27 transitive callers',
    risk: 46,
    riskLabel: 'MEDIUM · 46/100',
    lcov: 42.85,
    lcovLabel: '42.85%',
    note: 'Core ACP session bridge referenced by 27 callers across the CLI.',
  },
  {
    id: 'entrypoint',
    depth: 'depth 6',
    file: 'packages/cli/src/m31a.tsx',
    callers: 'Entrypoint boundary',
    risk: 19,
    riskLabel: 'UNMEASURED',
    lcov: 0,
    lcovLabel: 'Unmeasured',
    note: 'Kept distinct from 0% coverage so unmeasured files are never misreported.',
  },
];

const SECONDARY_SURFACES = [
  {
    id: 'cli',
    num: '01',
    icon: Terminal,
    title: 'M31A CLI & Ink TUI',
    badge: 'Terminal interface',
    description:
      'Interactive React/Ink terminal UI paired with a yargs CLI. Switch providers with /model, branch sessions via History V2, and ship via npx or native SEA packages.',
    highlights: [
      'Multi-provider switching (/auth, /model) across NIM, Groq, OpenRouter, TokenRouter',
      'History V2 branch-aware checkpoints, /resume, and /rewind',
      'OS-native .pkg, .dmg, .deb, .rpm, Arch, and .exe installers',
    ],
    snippet: 'npx m31a\nm31a -m nvidia/nemotron-3-ultra-550b-a55b',
    linkText: 'Explore CLI features',
    linkHref: '/features',
    isExternal: false,
  },
  {
    id: 'remote',
    num: '02',
    icon: Send,
    title: 'Telegram Remote Assistant',
    badge: 'm31a remote',
    description:
      'Trigger tasks, inspect workspace status, and approve or deny tool calls from Telegram while source code, shell runs, and LLM keys stay local.',
    highlights: [
      'Telegram Serverless (tgcloud) or Self-Hosted Cloud Relay (m31a remote connect)',
      '256-bit gateway secret + explicit local workspace allowlist',
      'Inline Approve / Deny buttons and /pair, /new, /status, /cancel, /model',
    ],
    snippet: 'm31a remote setup\nm31a remote connect',
    linkText: 'Read Telegram Remote guide',
    linkHref: siteConfig.links.telegramGuide,
    isExternal: true,
  },
  {
    id: 'headless',
    num: '03',
    icon: Cpu,
    title: 'Headless, CI & ACP',
    badge: 'Automation · ACP',
    description:
      'Run the exact same core runtime non-interactively in CI pipelines, background schedules, or editor integrations over Agent Client Protocol stdio.',
    highlights: [
      '-p / --prompt with text, JSON, or stream-json events',
      'm31a --acp JSON-RPC stdio bridge + native LSP checks',
      'm31a hub & m31a schedule for recurring local automation',
    ],
    snippet: 'm31a -p "Review the diff" --output-format json\nm31a --acp',
    linkText: 'Read headless CI tutorial',
    linkHref: `${siteConfig.links.docs}docs/tutorials/headless-ci`,
    isExternal: true,
  },
];

export default function ProductSurfaces() {
  const [activeNode, setActiveNode] = useState(IMPACT_NODES[2]);

  return (
    <section id="surfaces" className="w-full bg-background border-b border-border">
      {/* Top Header Band */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16 border-b border-border flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-accent mb-3">
            02 · Interaction Surfaces
          </p>
          <h2 className="font-display font-medium text-foreground text-balance">
            Multiple surfaces, one core runtime
          </h2>
        </div>
        <p className="text-sm sm:text-base text-foreground-muted leading-relaxed text-pretty max-w-xl">
          Static impact intelligence, the Ink terminal UI, Telegram remote control, headless CI, and ACP editor bridges all share the same typed <code className="text-xs font-mono text-foreground">@m31a/core</code> engine.
        </p>
      </div>

      {/* Interactive Blast-Radius Blueprint (Full-Width Exposed Split) */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 lg:border-r lg:border-border space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" size="sm" icon={Network}>
                @m31a/core · impact
              </Badge>
              <span className="text-xs font-mono text-foreground-subtle">
                Static code intelligence
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-medium text-foreground tracking-tight">
              M31A Impact Engine
            </h3>

            <p className="text-sm text-foreground-muted leading-relaxed">
              Before editing, M31A indexes TypeScript ASTs, JSON manifests, and Python modules into a checksum-verified <code className="text-xs font-mono text-foreground">SemanticDependencyGraph</code> — mapping LCOV coverage directly onto callers.
            </p>

            <ul className="space-y-2.5 pt-2">
              {[
                '/impact status, index, file, symbol, diff, and explain',
                'impact_analysis available even in read-only plan mode',
                'Bidirectional conflict checks before parallel agent_team runs',
              ].map((item) => (
                <li key={item} className="text-sm text-foreground flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={siteConfig.links.impactGuide}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5 w-fit"
          >
            Read M31A Impact guide
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Dependency Graph Table & Proportional LCOV Meters */}
        <div className="lg:col-span-7 bg-[#06090e] text-[#edf3f8] p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-[#1e2938]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1e2938] text-xs font-mono">
            <span className="text-[#99a9bd]">/impact explain packages/cli/src/commands/about.ts</span>
            <span className="text-[#eab308] tabular-nums">{activeNode.riskLabel}</span>
          </div>

          <div className="divide-y divide-[#1e2938] border border-[#1e2938] rounded-[8px] overflow-hidden bg-[#0a0f17]">
            {IMPACT_NODES.map((node) => {
              const isSelected = activeNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors font-mono text-xs ${
                    isSelected ? 'bg-[#121c2a]' : 'hover:bg-[#0d131d]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-16 shrink-0 tabular-nums ${isSelected ? 'text-[#8ccf7e]' : 'text-[#6c7d94]'}`}>
                      {node.depth}
                    </span>
                    <span className="text-[#edf3f8] truncate">{node.file}</span>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-[#99a9bd] hidden sm:inline">{node.callers}</span>
                    <div className="w-24 h-1.5 rounded-full bg-[#1e2938] overflow-hidden" aria-hidden="true">
                      <div
                        className="h-full bg-[#8ccf7e]"
                        style={{ width: `${node.lcov}%` }}
                      />
                    </div>
                    <span className={`w-20 text-right tabular-nums ${node.lcov === 0 ? 'text-[#6c7d94]' : 'text-[#4cc38a]'}`}>
                      {node.lcovLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 font-mono text-xs">
            <div className="p-3.5 rounded-[8px] bg-[#0d131d] border border-[#1e2938]">
              <div className="text-2xl font-medium text-[#edf3f8] tabular-nums">28</div>
              <div className="text-[#99a9bd] mt-1">Affected files</div>
            </div>
            <div className="p-3.5 rounded-[8px] bg-[#0d131d] border border-[#1e2938]">
              <div className="text-2xl font-medium text-[#8ccf7e] tabular-nums">42.85%</div>
              <div className="text-[#99a9bd] mt-1">LCOV measured</div>
            </div>
            <div className="p-3.5 rounded-[8px] bg-[#0d131d] border border-[#1e2938] text-[#99a9bd] font-sans leading-relaxed">
              {activeNode.note}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Exposed Architectural Grid (No card boxes) */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {SECONDARY_SURFACES.map((surface) => {
          const Icon = surface.icon;
          return (
            <div
              key={surface.id}
              className="p-6 sm:p-10 flex flex-col justify-between gap-6 bg-background"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-accent tabular-nums">
                    {surface.num} · {surface.badge}
                  </span>
                  <Icon className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="text-xl font-display font-medium text-foreground mb-2">
                    {surface.title}
                  </h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {surface.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {surface.highlights.map((highlight) => (
                    <li key={highlight} className="text-xs text-foreground-muted flex items-start gap-2 leading-relaxed">
                      <Check className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <pre className="p-3.5 rounded-[8px] bg-[#06090e] border border-[#1e2938] text-[#edf3f8] font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                  <code>{surface.snippet}</code>
                </pre>

                {surface.isExternal ? (
                  <a
                    href={surface.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
                  >
                    {surface.linkText}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={surface.linkHref}
                    className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
                  >
                    {surface.linkText}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
