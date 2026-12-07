import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

export default function ProductSurfaces() {
  const surfaces = [
    {
      id: 'cli',
      title: 'M31A CLI & Ink TUI',
      badge: 'Terminal interface',
      badgeVariant: 'accent',
      description:
        'An interactive React and Ink terminal UI paired with a full yargs CLI. Install via npx, npm, or standalone OS-native packages with no Node.js required.',
      highlights: [
        'Multi-provider switching via /auth and /model (NIM, Groq, OpenRouter, TokenRouter)',
        'History V2 branch-aware checkpoints, /resume, and /rewind',
        'Grouped skill activations and live tool confirmation prompts',
        'OS-native .pkg, .dmg, .deb, .rpm, Arch, and .exe installers',
      ],
      linkText: 'Explore CLI features',
      linkHref: '/features',
      isExternal: false,
      codeSnippet: `npx m31a
m31a models list --all
m31a -m nvidia/nemotron-3-ultra-550b-a55b`,
    },
    {
      id: 'impact',
      title: 'M31A Impact Engine',
      badge: '@m31a/core · impact',
      badgeVariant: 'accent',
      description:
        'Static code intelligence built into the core runtime. Parses TypeScript AST, JSON manifests, and Python modules into a checksum-verified local dependency graph.',
      highlights: [
        '/impact status, /impact file, /impact symbol, /impact diff, and /impact explain',
        'impact_analysis tool available even in read-only plan mode',
        'Maps coverage/lcov.info line hits onto affected files and symbols',
        'Directional conflict checks before parallel agent_team tasks',
      ],
      linkText: 'Read M31A Impact guide',
      linkHref: siteConfig.links.impactGuide,
      isExternal: true,
      codeSnippet: `/impact explain packages/cli/src/commands/about.ts
# Risk: MEDIUM (34/100) · 28 affected files · 42.85% LCOV`,
    },
    {
      id: 'remote',
      title: 'Telegram Remote Assistant',
      badge: 'm31a remote',
      badgeVariant: 'default',
      description:
        'Steer local coding sessions from a private Telegram chat while source code, shell execution, sandboxes, transcripts, and API keys stay strictly on your machine.',
      highlights: [
        'Guided onboarding with m31a remote setup and 256-bit gateway secret',
        'Telegram Serverless or Self-Hosted Cloud Relay (m31a remote connect)',
        'Streams ACP progress and renders inline Approve / Deny buttons',
        'Manage sessions remotely via /pair, /new, /status, /cancel, and /model',
      ],
      linkText: 'Read Telegram Remote guide',
      linkHref: siteConfig.links.telegramGuide,
      isExternal: true,
      codeSnippet: `m31a remote setup
m31a remote connect
m31a remote status`,
    },
    {
      id: 'headless',
      title: 'Headless, CI & ACP',
      badge: 'Automation · JSON · ACP',
      badgeVariant: 'default',
      description:
        'Run the exact same runtime non-interactively in CI pipelines, background schedules, or editor integrations over Agent Client Protocol stdio.',
      highlights: [
        '-p / --prompt with plain text, JSON, or stream-json events',
        'm31a --acp JSON-RPC stdio bridge for editor clients and native LSP checks',
        'm31a hub and m31a schedule for local recurring tasks',
        'Optional Exa web search and Lightpanda JS rendering for web_fetch',
      ],
      linkText: 'Read headless CI tutorial',
      linkHref: `${siteConfig.links.docs}docs/tutorials/headless-ci`,
      isExternal: true,
      codeSnippet: `m31a -p "Review the diff" --output-format json
m31a -p "Run tests" --output-format stream-json
m31a --acp`,
    },
  ];

  return (
    <Section id="surfaces" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Interaction Surfaces
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Multiple surfaces, one core runtime
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Interactive TUI, static impact analysis, Telegram remote control, headless CI, and ACP integrations all share the same typed core.
        </p>
      </div>

      <div className="space-y-6">
        {surfaces.map((surface, index) => (
          <div
            key={surface.id}
            className={`card p-5 md:p-8 flex flex-col lg:flex-row items-stretch gap-6 lg:gap-8 ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="flex-1 min-w-0 flex flex-col justify-between gap-6">
              <div>
                <Badge variant={surface.badgeVariant} className="mb-3">
                  {surface.badge}
                </Badge>
                <h3 className="font-display font-medium text-foreground mb-3">
                  {surface.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed mb-5 max-w-xl">
                  {surface.description}
                </p>

                <ul className="space-y-2.5">
                  {surface.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-foreground flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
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

            <div className="w-full lg:w-[46%] min-w-0 flex flex-col justify-center">
              <div className="terminal-window p-4 font-mono text-xs text-[#eef0f5] overflow-x-auto">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-[#252c3b] text-[#7a8296]">
                  <span className="terminal-dot" />
                  <span className="terminal-dot" />
                  <span className="terminal-dot" />
                  <span className="text-xs ml-1">{surface.id}.sh</span>
                </div>
                <pre className="text-[#eef0f5] leading-relaxed overflow-x-auto whitespace-pre">
                  <code>{surface.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
