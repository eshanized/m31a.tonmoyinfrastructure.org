import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import UseCases from '@/components/sections/UseCases';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'M31A Developer Workflows',
  description: 'Practical M31A workflows: Impact dependency tracing, Telegram remote control, root-cause debugging, isolated worktrees, and CI reviews.',
  path: '/use-cases',
  keywords: ['AI coding agent workflows', 'terminal coding agent use cases', 'M31A Impact', 'headless coding agent'],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'M31A Developer Workflows and Use Cases',
  description: 'Practical workflows for using M31A to understand repositories, plan changes, implement code, and automate repeatable tasks.',
  mainEntityOfPage: siteConfig.url + '/use-cases',
  about: { '@type': 'SoftwareApplication', name: siteConfig.fullName, url: siteConfig.url },
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  publisher: { '@type': 'Organization', name: siteConfig.author.organization, url: 'https://tonmoyinfrastructure.org' },
};

const SLASH_COMMANDS = [
  { cmd: '/impact', desc: 'Run deterministic dependency graph analysis + AI interpretation (status, index, file, symbol, diff, explain)' },
  { cmd: '/space', desc: 'Open Engineering Workspace views (Overview, Specs & ADRs, Delivery & Tasks, Quality)' },
  { cmd: '/auth', desc: 'Configure NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, or Cloudflare Workers AI' },
  { cmd: '/model', desc: 'Search models, pin favorites, and switch providers without restarting' },
  { cmd: '/mcp', desc: 'Inspect connected Model Context Protocol servers, tools, and prompts' },
  { cmd: '/skills', desc: 'Discover and activate SKILL.md Agent Skills grouped in the activity UI' },
  { cmd: '/resume & /opencode', desc: 'Browse History V2 sessions with SQLite FTS, rewind branches, or continue OpenCode sessions' },
];

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Developer Workflows', href: '/use-cases' },
]);

export default function UseCasesPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />

      <PageHeader
        eyebrow="Developer Workflows"
        title="Practical ways to use M31A"
        description="M31A is designed for more than one-shot code generation. Explore interactive workflows for static impact tracing, Telegram remote steering, worktree sandboxing, and headless CI."
        badges={
          <>
            <Badge variant="accent" size="sm">6 interactive workflows</Badge>
            <Badge variant="default" size="sm">TUI · Remote · CI</Badge>
          </>
        }
      />

      {/* Interactive Workflow Lab */}
      <UseCases />

      {/* Slash Command Reference Band */}
      <section className="py-12 md:py-16 bg-background-soft border-t border-border">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-mono text-accent mb-2">In-session controls</p>
            <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground">
              Key interactive slash commands
            </h2>
          </div>

          <div className="ticked overflow-hidden rounded-large border border-border-dark bg-background-dark">
            <div className="flex items-center justify-between gap-2 border-b border-border-dark px-4 py-2.5 font-mono text-[10px] text-foreground-subtle sm:px-6">
              <span className="inline-flex items-center gap-2 text-foreground-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                in-session control surface
              </span>
              <span>type / to open</span>
            </div>
            <div className="divide-y divide-[rgb(var(--border-dark))]">
              {SLASH_COMMANDS.map((item) => (
                <div key={item.cmd} className="group p-4 md:px-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 transition-colors hover:bg-surface-dark">
                  <code className="text-sm font-mono font-medium text-signal sm:w-48 shrink-0">{item.cmd}</code>
                  <p className="text-sm text-foreground-muted flex-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <Link className="font-medium text-accent hover:underline inline-flex items-center gap-1" href="/features">
              Explore all capabilities <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link className="font-medium text-accent hover:underline inline-flex items-center gap-1" href="/getting-started">
              Install and configure M31A <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link className="font-medium text-accent hover:underline inline-flex items-center gap-1" href="/security">
              Execution controls <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
