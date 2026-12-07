import { ArrowRight, Check, Network, Send, Terminal, Cpu } from 'lucide-react';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

const IMPACT_GRAPH_ROWS = [
  { depth: 'target', file: 'packages/cli/src/commands/about.ts', callers: 'Root module', lcov: '68.4%' },
  { depth: 'depth 1', file: 'acpCommandHandler.ts', callers: '1 direct caller', lcov: '51.2%' },
  { depth: 'depth 2', file: 'acpSession.ts', callers: '27 transitive callers', lcov: '42.85%' },
  { depth: 'depth 6', file: 'packages/cli/src/m31a.tsx', callers: 'Entrypoint boundary', lcov: 'Unmeasured' },
];

const SECONDARY_SURFACES = [
  {
    id: 'cli',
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
  return (
    <Section id="surfaces" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-accent mb-3">
          02 · Interaction Surfaces
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Multiple surfaces, one core runtime
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Static impact intelligence, the Ink terminal UI, Telegram remote control, headless CI, and ACP editor bridges all share the same typed <code className="text-xs font-mono text-foreground">@m31a/core</code> engine.
        </p>
      </div>

      {/* Featured Anchor: M31A Impact Static Dependency Graph */}
      <div className="card p-6 md:p-8 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" size="sm" icon={Network}>
                @m31a/core · impact
              </Badge>
              <span className="text-xs font-mono text-foreground-subtle">
                Static code intelligence
              </span>
            </div>

            <h3 className="text-2xl font-display font-medium text-foreground tracking-tight">
              M31A Impact Engine
            </h3>

            <p className="text-sm text-foreground-muted leading-relaxed">
              Before a single line changes, M31A builds a checksum-verified <code className="text-xs font-mono text-foreground">SemanticDependencyGraph</code> across TypeScript ASTs, JSON manifests, and Python modules — mapping LCOV test hits directly onto affected callers.
            </p>

            <ul className="space-y-2.5 pt-1">
              {[
                '/impact status, /impact index, /impact file, /impact symbol, /impact diff, and /impact explain',
                'impact_analysis tool available even in read-only plan mode',
                'Keeps unmeasured files distinct from 0% LCOV coverage during planning',
                'Bidirectional dependency conflict checks before parallel agent_team runs',
              ].map((item) => (
                <li key={item} className="text-sm text-foreground flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href={siteConfig.links.impactGuide}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
              >
                Read M31A Impact guide
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Visual blast-radius table & coverage moment */}
          <div className="lg:col-span-6 terminal-window">
            <div className="terminal-titlebar">
              <div className="flex items-center gap-2">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="text-xs text-[#99a9bd] ml-1">/impact explain about.ts</span>
              </div>
              <span className="text-xs font-mono text-[#eab308] tabular-nums">
                Risk: MEDIUM · 34/100
              </span>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-[8px] bg-[#0d131d] border border-[#1e2938]">
                  <div className="text-lg font-medium text-[#edf3f8] tabular-nums">28</div>
                  <div className="text-[#99a9bd] mt-0.5">Affected files</div>
                </div>
                <div className="p-3 rounded-[8px] bg-[#0d131d] border border-[#1e2938]">
                  <div className="text-lg font-medium text-[#2dd4bf] tabular-nums">6</div>
                  <div className="text-[#99a9bd] mt-0.5">Max caller depth</div>
                </div>
                <div className="p-3 rounded-[8px] bg-[#0d131d] border border-[#1e2938]">
                  <div className="text-lg font-medium text-[#4cc38a] tabular-nums">42.85%</div>
                  <div className="text-[#99a9bd] mt-0.5">LCOV measured</div>
                </div>
              </div>

              <div className="rounded-[8px] border border-[#1e2938] bg-[#0d131d] divide-y divide-[#1e2938] text-xs">
                {IMPACT_GRAPH_ROWS.map((row) => (
                  <div key={row.depth} className="px-3 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[#2dd4bf] w-14 shrink-0 tabular-nums">{row.depth}</span>
                      <span className="text-[#edf3f8] truncate">{row.file}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 text-[#99a9bd] tabular-nums">
                      <span className="hidden sm:inline">{row.callers}</span>
                      <span className={row.lcov === 'Unmeasured' ? 'text-[#6c7d94]' : 'text-[#4cc38a]'}>
                        {row.lcov}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary 3-column bento row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SECONDARY_SURFACES.map((surface) => {
          const Icon = surface.icon;
          return (
            <div
              key={surface.id}
              className="card p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="default" size="sm">
                    {surface.badge}
                  </Badge>
                  <Icon className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="text-lg font-display font-medium text-foreground mb-2">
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
                <pre className="p-3 rounded-[8px] bg-[#06090e] border border-[#1e2938] text-[#edf3f8] font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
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
    </Section>
  );
}
