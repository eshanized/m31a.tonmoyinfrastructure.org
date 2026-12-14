import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, GitBranch, ShieldCheck, Workflow } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About M31A & Origin Story',
  description: 'Learn about M31A (Mubasshira 31 Autonomous), its open-source architecture, MIT license, and the personal story behind its name.',
  path: '/about',
});

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'About M31A', href: '/about' },
]);

const capabilities = [
  {
    icon: Code2,
    title: 'Codebase-aware work',
    description: 'Explore repositories, search source files, inspect context, apply patch-based edits, and run shell commands through the same agent runtime.',
  },
  {
    icon: GitBranch,
    title: 'Local code intelligence',
    description: 'M31A Impact builds an incremental dependency graph and helps explain which files, symbols, and relationships may be affected by a proposed change.',
  },
  {
    icon: ShieldCheck,
    title: 'Explicit execution controls',
    description: 'Workspace trust, approval modes, policies, credential handling, and sandbox options keep tool execution visible and bounded.',
  },
  {
    icon: Workflow,
    title: 'Composable workflows',
    description: 'MCP, Agent Skills, lifecycle hooks, extensions, ACP, agent teams, and headless output connect M31A to wider engineering workflows.',
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={breadcrumbData} />
      <PageHeader
        eyebrow="About the project"
        title="An engineering agent that works where developers already work."
        description="M31A is an open-source, terminal-first AI coding agent and local code-intelligence CLI. It brings model-driven reasoning, repository tools, dependency analysis, and controlled execution into a workflow developers inspect and run locally."
        badges={
          <>
            <Badge variant="accent" size="sm">Open source · MIT</Badge>
            <Badge variant="default" size="sm">Current release: v{siteConfig.version}</Badge>
            <Badge variant="default" size="sm">Node.js 20+ &amp; SEA Native</Badge>
          </>
        }
        actions={
          <>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-md">
              Explore the source <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link href="/blog" className="btn btn-outline btn-md">
              Read engineering notes <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* Editorial 2-Column Broadsheet Layout */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        {/* Sticky Left Column: Origin Note & Quick Index */}
        <aside className="lg:col-span-4 lg:border-r lg:border-border bg-background-soft p-6 sm:p-10">
          <div className="lg:sticky lg:top-20 space-y-8">
            <div className="border-l-2 border-accent pl-5 space-y-3">
              <p className="text-xs font-mono text-accent">A personal note about the name</p>
              <h2 className="text-xl font-display font-medium text-foreground">
                There is a story behind M31A.
              </h2>
              <p className="text-sm text-foreground-muted leading-relaxed">
                For me, the name has a personal origin: the M comes from Mubasshira&apos;s first name, 31 points to December 31—her birthday, and the A stands for Autonomous. Expanded in full: Mubasshira 31 Autonomous. It is a small part of the project&apos;s history, but an important one to me.
              </p>
              <Link href="/blog/story-behind-m31a" className="blog-read-link pt-1">
                Read the story behind M31A <ArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-6 border-t border-border space-y-2 text-xs font-mono text-foreground-subtle">
              <div className="text-foreground font-medium">Project metadata</div>
              <div>Full name: M31A — {siteConfig.fullName}</div>
              <div>License: MIT</div>
              <div>Maintainer: Eshan Roy</div>
              <div>Organization: Tonmoy Infrastructure &amp; Vision</div>
            </div>
          </div>
        </aside>

        {/* Right Column: Narrative Sections separated by crisp 1px hairlines */}
        <div className="lg:col-span-8 divide-y divide-border border-t lg:border-t-0 border-border">
          <section className="p-6 sm:p-10 lg:p-12 space-y-6">
            <div>
              <p className="text-xs font-mono text-accent mb-2">01 · The problem we work on</p>
              <h2 className="text-2xl sm:text-3xl font-display font-medium tracking-tight text-foreground">
                Generating code is only one part of software engineering.
              </h2>
              <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed max-w-3xl">
                A useful coding agent has to understand the repository it is changing, use tools in a predictable way, preserve the developer&apos;s ability to intervene, and leave enough evidence for someone to review the result.
              </p>
            </div>

            <div className="ticked grid grid-cols-1 md:grid-cols-2 border border-border rounded-large overflow-hidden divide-y md:divide-y-0 md:divide-x divide-border">
              {capabilities.map(({ icon: Icon, title, description }, idx) => (
                <div key={title} className="lift relative overflow-hidden p-5 bg-surface space-y-2.5">
                  <span aria-hidden="true" className="pointer-events-none absolute -right-1.5 -top-4 select-none font-display text-[4.5rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">{String(idx + 1).padStart(2, '0')}</span>
                  <Icon className="relative w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-base font-medium text-foreground">{title}</h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="p-6 sm:p-10 lg:p-12 space-y-4">
            <p className="text-xs font-mono text-accent">02 · How it is built</p>
            <h2 className="text-2xl sm:text-3xl font-display font-medium tracking-tight text-foreground">
              One runtime, several ways to use it.
            </h2>
            <p className="text-sm md:text-base text-foreground-muted leading-relaxed max-w-3xl">
              The published product is a TypeScript monorepo organized as npm workspaces: <code>@m31a/cli</code> owns the Ink terminal experience, <code>@m31a/core</code> contains the agent runtime, providers, M31A Impact, policy checks, and History V2, while <code>@m31a/genai</code>, <code>@m31a/devtools</code>, and <code>@m31a/test-utils</code> support shared types and testing.
            </p>
            <Link href="/architecture" className="blog-read-link pt-2">
              Explore the architecture <ArrowRight aria-hidden="true" />
            </Link>
          </section>

          <section className="p-6 sm:p-10 lg:p-12 space-y-6">
            <div>
              <p className="text-xs font-mono text-accent mb-2">03 · Repository understanding</p>
              <h2 className="text-2xl sm:text-3xl font-display font-medium tracking-tight text-foreground">
                M31A Impact adds a map before the change.
              </h2>
              <p className="mt-3 text-sm md:text-base text-foreground-muted leading-relaxed max-w-3xl">
                M31A Impact discovers TypeScript ASTs, JSON manifests, and Python modules into an incremental checksum-aware graph, mapping LCOV execution reports without misreporting unmeasured targets as 0%.
              </p>
            </div>

            <div className="ticked border border-border rounded-large divide-y divide-border bg-surface overflow-hidden">
              {[
                'Known dependency: report the relationship found in the indexed graph.',
                'Unknown reference: keep it unresolved instead of inventing an edge.',
                'Measured coverage: report the actual LCOV-derived value.',
                'No coverage report: show unavailable, not 0%.',
                'Uncertain task overlap: surface uncertainty rather than approving parallel work by default.',
              ].map((item) => (
                <div key={item} className="p-4 flex gap-3 text-sm text-foreground-muted leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="p-6 sm:p-10 lg:p-12 bg-background-soft space-y-4">
            <p className="text-xs font-mono text-accent">04 · Project status</p>
            <h2 className="text-2xl sm:text-3xl font-display font-medium tracking-tight text-foreground">
              A current release, and a roadmap that stays a roadmap.
            </h2>
            <p className="text-sm md:text-base text-foreground-muted leading-relaxed max-w-3xl">
              M31A v{siteConfig.version} strengthens explicit clarification handoffs (NEEDS_CLARIFICATION), provider-aware model routing across 7 providers, AI-assisted /impact analysis, Engineering Workspace (.m31a/.space/), fail-closed Windows AppContainer isolation, and MSI/Chocolatey packaging alongside History V2 and Telegram Remote Assistant.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/changelog" className="btn btn-accent btn-md">Read the changelog <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
              <a href={siteConfig.links.roadmap} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-md">View the roadmap <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </section>
        </div>
      </div>

      <Container size="default" className="py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-accent mb-2">Built in the open</p>
            <h2 className="text-2xl font-display font-medium tracking-tight text-foreground">Follow the work. Inspect the implementation. Contribute.</h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-md">GitHub <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href={siteConfig.links.docs} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-md">Documentation <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
      </Container>
    </div>
  );
}
