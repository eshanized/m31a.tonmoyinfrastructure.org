import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { siteConfig } from '@/lib/site-config';

const MONOREPO_PACKAGES = [
  {
    pkg: 'packages/cli',
    name: '@m31a/cli',
    role: 'Ink/React terminal UI, yargs CLI, slash commands (/impact, /auth, /mcp, /skills), ACP stdio server, hub & remote.',
    link: siteConfig.links.github,
  },
  {
    pkg: 'packages/core',
    name: '@m31a/core',
    role: 'Agent loop, NIM/Groq/OpenRouter/TokenRouter clients, M31A Impact engine, tools, TOML/JSON policies, sandboxes, History V2.',
    link: siteConfig.links.impactGuide,
  },
  {
    pkg: 'packages/genai',
    name: '@m31a/genai',
    role: 'Shared structural request and response types across supported inference providers.',
    link: siteConfig.links.github,
  },
  {
    pkg: 'packages/devtools',
    name: '@m31a/devtools',
    role: 'Integrated developer-tools inspector alongside the core runtime.',
    link: siteConfig.links.github,
  },
  {
    pkg: 'packages/test-utils',
    name: '@m31a/test-utils',
    role: 'Shared test utilities and harness support across monorepo workspaces.',
    link: siteConfig.links.github,
  },
];

const ROADMAP_MILESTONES = [
  { num: '0', title: 'Baseline & Architecture Audit', estimate: '1–2w' },
  { num: '1', title: 'M31A Impact Maturity', estimate: '4–6w' },
  { num: '2', title: 'Engineering Intelligence', estimate: '3–5w' },
  { num: '3', title: 'Autonomous Execution Runtime', estimate: '4–6w' },
  { num: '4', title: 'Verification Intelligence', estimate: '3–5w' },
  { num: '5', title: 'M31A Agent Orchestra', estimate: '4–6w' },
  { num: '6', title: 'Engineering Workspace UI', estimate: '3–5w' },
];

export default function ArchitectureSection() {
  return (
    <Section id="architecture" spacing="default" background="surface">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-accent mb-3">
            08 · Technology Foundation
          </p>
          <h2 className="font-display font-medium text-foreground text-balance mb-3">
            Monorepo architecture &amp; roadmap
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed text-pretty">
            M31A stays local-first and testable: an npm-workspaces TypeScript monorepo with Ink UI, static AST indexing, SQLite History V2, and Node.js SEA packaging.
          </p>
        </div>

        <Link
          href="/architecture"
          className="shrink-0 btn btn-primary btn-sm"
        >
          View architecture
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Workspace Packages Table */}
        <Card variant="default" className="lg:col-span-7 overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between gap-2 bg-surface-muted/60">
            <span className="text-sm font-medium text-foreground">
              npm workspace packages
            </span>
            <span className="text-xs font-mono text-foreground-subtle">
              TypeScript 5.8 · Node.js 20+
            </span>
          </div>

          <div className="divide-y divide-border">
            {MONOREPO_PACKAGES.map((item) => (
              <div key={item.name} className="p-4 md:px-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6">
                <div className="shrink-0 sm:w-40">
                  <div className="text-sm font-mono font-medium text-accent">{item.name}</div>
                  <div className="text-xs font-mono text-foreground-subtle">{item.pkg}</div>
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed flex-1">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Right: 7-Milestone Public Roadmap from README.md */}
        <Card variant="default" className="lg:col-span-5 p-5 md:p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-border">
              <h3 className="text-sm font-medium text-foreground">
                Public engineering roadmap
              </h3>
              <span className="text-xs font-mono text-foreground-subtle tabular-nums">
                7 milestones
              </span>
            </div>

            <ol className="space-y-2.5">
              {ROADMAP_MILESTONES.map((m) => (
                <li
                  key={m.num}
                  className="flex items-center justify-between gap-3 text-sm py-1.5 border-b border-border/60 last:border-b-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono text-accent tabular-nums w-4 shrink-0">
                      {m.num}
                    </span>
                    <span className="text-foreground truncate">{m.title}</span>
                  </div>
                  <span className="text-xs font-mono text-foreground-subtle tabular-nums shrink-0">
                    {m.estimate}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-3 border-t border-border flex items-center justify-between gap-3 text-xs">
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
        </Card>
      </div>
    </Section>
  );
}
