import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const MONOREPO_PACKAGES = [
  {
    pkg: 'packages/cli',
    name: '@m31a/cli',
    role: 'Ink/React terminal UI, yargs CLI, slash commands (/impact, /auth, /mcp, /skills), ACP stdio server, hub & remote.',
  },
  {
    pkg: 'packages/core',
    name: '@m31a/core',
    role: 'Agent loop, NIM/Groq/OpenRouter/TokenRouter clients, M31A Impact engine, tools, TOML/JSON policies, sandboxes, History V2.',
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
  { num: '0', title: 'Baseline & Architecture Audit', estimate: '1–2w', pct: 35 },
  { num: '1', title: 'M31A Impact Maturity', estimate: '4–6w', pct: 90 },
  { num: '2', title: 'Engineering Intelligence', estimate: '3–5w', pct: 75 },
  { num: '3', title: 'Autonomous Execution Runtime', estimate: '4–6w', pct: 90 },
  { num: '4', title: 'Verification Intelligence', estimate: '3–5w', pct: 75 },
  { num: '5', title: 'M31A Agent Orchestra', estimate: '4–6w', pct: 90 },
  { num: '6', title: 'Engineering Workspace UI', estimate: '3–5w', pct: 75 },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="w-full bg-background border-b border-border">
      {/* Header Band */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16 border-b border-border flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-accent mb-3">
            08 · Technology Foundation
          </p>
          <h2 className="font-display font-medium text-foreground text-balance mb-3">
            Monorepo architecture &amp; roadmap
          </h2>
          <p className="text-sm sm:text-base text-foreground-muted leading-relaxed text-pretty">
            An npm-workspaces TypeScript monorepo with Ink UI, static AST indexing, SQLite History V2, and Node.js SEA native packaging.
          </p>
        </div>

        <Link
          href="/architecture"
          className="shrink-0 btn btn-accent btn-sm w-fit"
        >
          View architecture
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      {/* Exposed 12-Col Structural Split */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Workspace Packages Ledger */}
        <div className="lg:col-span-7 lg:border-r lg:border-border">
          <div className="px-6 sm:px-10 py-4 border-b border-border bg-background-soft flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-medium text-foreground">
              npm workspace packages
            </span>
            <span className="text-xs font-mono text-foreground-subtle">
              TypeScript 5.8 · Node.js 20+
            </span>
          </div>

          <div className="divide-y divide-border">
            {MONOREPO_PACKAGES.map((item) => (
              <div key={item.name} className="px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6">
                <div className="shrink-0 sm:w-44">
                  <div className="text-sm font-mono font-medium text-accent">{item.name}</div>
                  <div className="text-xs font-mono text-foreground-subtle">{item.pkg}</div>
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed flex-1">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 7-Milestone Public Roadmap with Proportional Week Bars */}
        <div className="lg:col-span-5 border-t lg:border-t-0 border-border flex flex-col justify-between">
          <div>
            <div className="px-6 sm:px-10 py-4 border-b border-border bg-background-soft flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-medium text-foreground">
                Public engineering roadmap
              </span>
              <span className="text-xs font-mono text-foreground-subtle tabular-nums">
                7 milestones
              </span>
            </div>

            <ol className="divide-y divide-border">
              {ROADMAP_MILESTONES.map((m) => (
                <li
                  key={m.num}
                  className="px-6 sm:px-10 py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="text-xs font-mono text-accent tabular-nums w-4 shrink-0">
                      {m.num}
                    </span>
                    <span className="text-foreground truncate">{m.title}</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block w-16 h-1 rounded-full bg-surface-muted overflow-hidden" aria-hidden="true">
                      <div className="h-full bg-accent" style={{ width: `${m.pct}%` }} />
                    </div>
                    <span className="text-xs font-mono text-foreground-subtle tabular-nums w-10 text-right">
                      {m.estimate}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="px-6 sm:px-10 py-4 border-t border-border bg-background-soft flex items-center justify-between gap-3 text-xs">
            <span className="font-mono text-foreground-subtle">
              Indicative: 22–35 eng-weeks
            </span>
            <a
              href={siteConfig.links.roadmap}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1"
            >
              Read ROADMAP.md
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
