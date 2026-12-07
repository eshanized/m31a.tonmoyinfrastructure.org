import Link from 'next/link';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'M31A Providers and Integrations',
  description: 'Explore M31A model providers, OpenAI-compatible provider configuration, Model Context Protocol servers, Agent Skills, hooks, extensions, and Agent Client Protocol.',
  path: '/integrations',
  keywords: ['M31A integrations', 'MCP coding agent', 'AI model providers', 'Agent Client Protocol'],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'M31A Providers and Integrations',
  description: 'An overview of model providers and extension protocols supported by M31A.',
  mainEntityOfPage: siteConfig.url + '/integrations',
  about: { '@type': 'SoftwareApplication', name: siteConfig.fullName, url: siteConfig.url },
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  publisher: { '@type': 'Organization', name: siteConfig.author.organization, url: 'https://tonmoyinfrastructure.org' },
};

const integrations = [
  { title: 'Model providers', description: 'NVIDIA NIM is the default provider. M31A also includes built-in Groq, OpenRouter, and TokenRouter provider configurations and supports compatible endpoint configuration through its provider system.', details: ['NVIDIA NIM', 'Groq', 'OpenRouter', 'TokenRouter', 'Provider selection and model discovery from the CLI'], command: 'm31a models providers' },
  { title: 'Model Context Protocol', description: 'Connect MCP servers to expose external tools, resources, and prompts in an M31A session. Server-prefixed tool names help make the origin of an external tool visible.', details: ['Add and remove configured servers', 'Enable or disable server connections', 'Inspect available tools and resources'], command: 'm31a mcp' },
  { title: 'Skills, hooks, and extensions', description: 'Package reusable workflows as Agent Skills, run lifecycle hooks, and bundle extension configuration for repeatable project or user setups.', details: ['SKILL.md-based reusable instructions', 'JSON input/output lifecycle hooks', 'Extensions that bundle supported configuration'], command: 'm31a skills\nm31a hooks\nm31a extensions' },
  { title: 'Agent Client Protocol and connectors', description: 'M31A exposes ACP over stdio for compatible clients and includes commands for managing supported chat connector bridges.', details: ['ACP mode: --acp', 'Local background hub', 'Scheduled runs and chat connector management'], command: 'm31a --acp\nm31a connect' },
  { title: 'Telegram Remote Assistant', description: 'Control your locally running M31A coding agent remotely from Telegram using your own Telegram Serverless deployment or self-hosted WebSocket relay backed by the local ACP gateway.', details: ['Guided onboarding via m31a remote setup', 'Interactive inline Allow once / Reject tool approvals', 'Session resume across restarts, crash recovery, and canonical workspace allowlists'], command: 'm31a remote setup\nm31a remote start' },
];

export default function IntegrationsPage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <JsonLd data={structuredData} />
      <Container size="default">
        <header className="max-w-3xl mb-12">
          <Badge variant="default" className="mb-3">Extensible Runtime</Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground text-balance">Connect M31A to your engineering environment</h1>
          <p className="mt-5 text-base md:text-lg text-foreground-muted leading-relaxed">M31A combines model-provider configuration with open protocols and local extension points. The sections below describe integration surfaces available in the current CLI; they do not imply that every third-party client or server has been independently certified.</p>
        </header>
        <section className="max-w-4xl space-y-5">
          {integrations.map((integration) => (
            <article key={integration.title} className="rounded-xl border border-border bg-surface p-5 md:p-7">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">{integration.title}</h2>
              <p className="mt-2 text-sm md:text-base text-foreground-muted leading-relaxed">{integration.description}</p>
              <ul className="mt-4 list-disc pl-5 space-y-1 text-sm text-foreground-muted">{integration.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-background p-3 text-sm"><code>{integration.command}</code></pre>
            </article>
          ))}
        </section>
        <nav className="max-w-4xl mt-10 flex flex-wrap gap-4 text-sm" aria-label="Integration resources">
          <Link className="underline underline-offset-4" href="/tutorials/telegram-remote-assistant">Telegram Remote Assistant tutorial</Link>
          <Link className="underline underline-offset-4" href="/blog/2026-12-07-m31a-telegram-remote-assistant">Telegram Remote Assistant architecture blog</Link>
          <Link className="underline underline-offset-4" href="/getting-started">Getting started</Link>
          <Link className="underline underline-offset-4" href="/features">Feature reference</Link>
          <a className="underline underline-offset-4" href={siteConfig.links.docs} target="_blank" rel="noopener noreferrer">Documentation site</a>
          <a className="underline underline-offset-4" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">Source repository</a>
        </nav>
      </Container>
    </div>
  );
}
