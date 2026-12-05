import Link from 'next/link';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'M31A Developer Workflows and Use Cases',
  description: 'Explore practical M31A workflows for codebase analysis, safer implementation, isolated changes, headless automation, and extending the coding agent with MCP.',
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

const workflows = [
  { title: 'Investigate a codebase before editing', description: 'Use M31A Impact to inspect the local index, identify relationships around a file or symbol, and understand the current diff before choosing an implementation.', commands: ['/impact status', '/impact file packages/core/src/agent/agent-session.ts', '/impact diff'] },
  { title: 'Make a change in an isolated worktree', description: 'Run a task in a Git worktree to separate the agent’s work from the current checkout. Combine this with configured sandboxing when the host supports it.', commands: ['m31a --worktree --sandbox'] },
  { title: 'Run a bounded task from CI or a script', description: 'Use prompt mode for non-interactive work and select a structured output format when another process needs to consume the result.', commands: ['m31a -p "Review this diff for bugs" --output-format json'] },
  { title: 'Extend the runtime with external tools', description: 'Connect Model Context Protocol servers to make additional tools and resources available in the agent session, then manage configured servers from the CLI.', commands: ['m31a mcp'] },
  { title: 'Resume and organise longer work', description: 'Continue a recent session rather than restarting the conversation, and use the session history controls to inspect or branch previous work.', commands: ['m31a --resume latest'] },
];

export default function UseCasesPage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <JsonLd data={structuredData} />
      <Container size="default">
        <header className="max-w-3xl mb-12">
          <Badge variant="default" className="mb-3">Developer Workflows</Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground text-balance">Practical ways to use M31A</h1>
          <p className="mt-5 text-base md:text-lg text-foreground-muted leading-relaxed">M31A is designed for more than one-shot code generation. These examples show how its repository analysis, execution controls, sessions, and automation fit into everyday engineering work.</p>
        </header>
        <section className="max-w-4xl space-y-5">
          {workflows.map((workflow, index) => (
            <article key={workflow.title} className="rounded-xl border border-border bg-surface p-5 md:p-7">
              <p className="text-xs font-mono text-foreground-subtle mb-2">WORKFLOW {index + 1}</p>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">{workflow.title}</h2>
              <p className="mt-2 text-sm md:text-base text-foreground-muted leading-relaxed">{workflow.description}</p>
              <div className="mt-4 space-y-2">
                {workflow.commands.map((command) => <pre key={command} className="overflow-x-auto rounded-lg border border-border bg-background p-3 text-sm"><code>{command}</code></pre>)}
              </div>
            </article>
          ))}
        </section>
        <div className="max-w-4xl mt-10 flex flex-wrap gap-4 text-sm">
          <Link className="underline underline-offset-4" href="/features">Explore all capabilities</Link>
          <Link className="underline underline-offset-4" href="/getting-started">Install and configure M31A</Link>
          <Link className="underline underline-offset-4" href="/security">Understand the execution controls</Link>
          <a className="underline underline-offset-4" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">Inspect the implementation</a>
        </div>
      </Container>
    </div>
  );
}
