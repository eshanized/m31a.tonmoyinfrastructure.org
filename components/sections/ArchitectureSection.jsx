import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import { siteConfig } from '@/lib/site-config';

const MONOREPO_PACKAGES = [
  {
    pkg: 'packages/cli',
    name: '@m31a/cli',
    role: 'Ink/React terminal UI, yargs CLI, slash commands (/impact, /space, /auth, /mcp, /skills), ACP stdio server, hub & remote.',
  },
  {
    pkg: 'packages/core',
    name: '@m31a/core',
    role: 'Agent loop, 7 provider resolvers, M31A Impact engine, Engineering Workspace, ClarificationHandoffRegistry, sandboxes, History V2.',
  },
  {
    pkg: 'packages/genai',
    name: '@m31a/genai',
    role: 'Shared structural request and response types across supported inference providers.',
  },
  {
    pkg: 'packages/devtools',
    name: '@m31a/devtools',
    role: 'Integrated developer-tools inspector alongside the core runtime.',
  },
  {
    pkg: 'packages/test-utils',
    name: '@m31a/test-utils',
    role: 'Shared test utilities and harness support across monorepo workspaces.',
  },
];

const ROADMAP_MILESTONES = [
  { num: '0', title: 'Baseline & Architecture Audit', estimate: '1–2w', pct: 100 },
  { num: '1', title: 'M31A Impact Maturity', estimate: '4–6w', pct: 90 },
  { num: '2', title: 'Engineering Intelligence', estimate: '3–5w', pct: 85 },
  { num: '3', title: 'Autonomous Execution Runtime', estimate: '4–6w', pct: 90 },
  { num: '4', title: 'Verification Intelligence', estimate: '3–5w', pct: 80 },
  { num: '5', title: 'M31A Agent Orchestra', estimate: '4–6w', pct: 75 },
  { num: '6', title: 'Engineering Workspace UI', estimate: '3–5w', pct: 85 },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="09"
          label="technology foundation / monorepo"
          title="Monorepo architecture & roadmap"
          description="An npm-workspaces TypeScript monorepo with Ink UI, static AST indexing, Engineering Workspace state, SQLite History V2, and Node.js SEA native packaging."
          action={
            <Link href="/architecture" className="btn btn-accent btn-sm w-fit">
              View architecture
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-large border border-border lg:mt-10 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7 lg:border-r lg:border-border">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-5 py-3 sm:px-6">
              <span className="font-mono text-[10px] text-foreground">npm workspace packages</span>
              <span className="font-mono text-[10px] text-foreground-subtle">
                TypeScript 5.8 · Node.js 20+
              </span>
            </div>

            <div className="divide-y divide-border bg-surface">
              {MONOREPO_PACKAGES.map((item, index) => (
                <div
                  key={item.name}
                  className="group flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-surface-muted/40 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-6"
                >
                  <div className="flex min-w-0 shrink-0 items-baseline gap-3 sm:w-52">
                    <span className="font-mono text-[10px] tabular-nums text-foreground-subtle">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-mono text-[13px] font-medium text-accent">
                        {item.name}
                      </div>
                      <div className="truncate font-mono text-[10px] text-foreground-subtle">
                        {item.pkg}
                      </div>
                    </div>
                  </div>
                  <p className="min-w-0 flex-1 text-[11px] leading-relaxed text-foreground-muted sm:text-xs">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="min-w-0 flex flex-col border-t border-border lg:col-span-5 lg:border-t-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-5 py-3 sm:px-6">
              <span className="font-mono text-[10px] text-foreground">public engineering roadmap</span>
              <span className="font-mono text-[10px] tabular-nums text-foreground-subtle">
                7 milestones
              </span>
            </div>

            <ol className="flex-1 divide-y divide-border bg-surface">
              {ROADMAP_MILESTONES.map((m) => (
                <li key={m.num} className="flex items-center justify-between gap-4 px-5 py-3 sm:px-6">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="w-4 shrink-0 font-mono text-[10px] tabular-nums text-accent">
                      {m.num}
                    </span>
                    <span className="truncate text-[11px] text-foreground sm:text-xs">{m.title}</span>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <div
                      className="hidden h-1 w-16 overflow-hidden rounded-full bg-surface-muted sm:block"
                      aria-hidden="true"
                    >
                      <div className="h-full bg-accent" style={{ width: `${m.pct}%` }} />
                    </div>
                    <span className="w-10 text-right font-mono text-[10px] tabular-nums text-foreground-subtle">
                      {m.estimate}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background-soft px-5 py-3.5 sm:px-6">
              <span className="font-mono text-[10px] text-foreground-subtle">
                Indicative: 22–35 eng-weeks
              </span>
              <a
                href={siteConfig.links.roadmap}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Read ROADMAP.md
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
