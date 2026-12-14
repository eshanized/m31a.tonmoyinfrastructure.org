import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import CodeBlock from '@/components/ui/CodeBlock';
import PageHeader from '@/components/ui/PageHeader';
import IntegrationsSection from '@/components/sections/IntegrationsSection';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'M31A Providers and Integrations',
  description: 'Explore M31A model providers, OpenAI-compatible provider configuration, Model Context Protocol servers, Agent Skills, hooks, extensions, Exa search, Lightpanda rendering, and Agent Client Protocol.',
  path: '/integrations',
  keywords: ['M31A integrations', 'MCP coding agent', 'AI model providers', 'Agent Client Protocol', 'TokenRouter'],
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
  {
    tag: 'Inference',
    title: 'Model providers (NIM, Groq, OpenRouter, TokenRouter)',
    description:
      'NVIDIA NIM is the default provider. M31A also includes built-in Groq, OpenRouter, and TokenRouter provider configurations plus custom OpenAI-compatible endpoints switchable at runtime via /model and /auth.',
    details: [
      'NVIDIA NIM (Nemotron, DeepSeek, Llama, Qwen)',
      'Groq, OpenRouter & TokenRouter (v0.2.4)',
      'Interactive model search & favorites via /model',
      'CLI inspection via m31a models providers & m31a models list --all',
    ],
    command: 'm31a models providers\nm31a models list --all',
    filename: 'providers.sh',
  },
  {
    tag: 'MCP',
    title: 'Model Context Protocol',
    description:
      'Connect MCP servers to expose external tools, resources, and prompts in an M31A session. Server-prefixed tool names make the origin of an external tool visible.',
    details: [
      'Add and remove configured servers',
      'Enable or disable server connections',
      'Inspect available tools and resources via /mcp',
    ],
    command: 'm31a mcp',
    filename: 'mcp.sh',
  },
  {
    tag: 'Extensions',
    title: 'Skills, hooks, and extensions',
    description:
      'Package reusable workflows as Agent Skills, run JSON-in/JSON-out lifecycle hooks, and bundle extension configuration for repeatable project or user setups.',
    details: [
      'SKILL.md-based reusable instructions grouped in UI',
      'JSON input/output lifecycle hooks',
      'Extensions bundling commands, skills, MCP, and policies',
    ],
    command: 'm31a skills\nm31a hooks\nm31a extensions',
    filename: 'extensions.sh',
  },
  {
    tag: 'Web Retrieval',
    title: 'Exa web search & Lightpanda WebFetch',
    description:
      'Use EXA_API_KEY for source-backed web_search, and optionally configure Lightpanda to render JavaScript-heavy documentation shells in web_fetch with strict local guardrails.',
    details: [
      'ExaSearchProvider behind EXA_API_KEY',
      'Bounded web_fetch responses via M31A_WEB_FETCH_MAX_BYTES',
      'Lightpanda auto mode with --block-private-networks and --obey-robots',
    ],
    command: 'export EXA_API_KEY="exa-..."\nexport M31A_WEB_FETCH_MAX_BYTES=10485760',
    filename: 'web.sh',
  },
  {
    tag: 'ACP & Hub',
    title: 'Agent Client Protocol, Hub & Connectors',
    description:
      'M31A exposes ACP over stdio for compatible editors, includes a local background hub daemon with recurring schedules, and manages supported chat connector bridges.',
    details: [
      'ACP stdio JSON-RPC mode: m31a --acp',
      'Local background hub: m31a hub',
      'Scheduled runs: m31a schedule & chat connectors: m31a connect',
    ],
    command: 'm31a --acp\nm31a hub\nm31a schedule',
    filename: 'acp-hub.sh',
  },
  {
    tag: 'm31a remote',
    title: 'Telegram Remote Assistant',
    description:
      'Control your locally running M31A coding agent remotely from Telegram using Telegram Serverless (tgcloud) or a self-hosted WebSocket relay backed by the local ACP gateway.',
    details: [
      'Guided onboarding via m31a remote setup',
      'Interactive inline Allow once / Reject tool approvals',
      'Session resume across restarts, crash recovery, and canonical workspace allowlists',
    ],
    command: 'm31a remote setup\nm31a remote connect',
    filename: 'remote.sh',
  },
];

export default function IntegrationsPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />

      <PageHeader
        eyebrow="Extensible Runtime · Protocols & Providers"
        title="Connect M31A to your engineering environment"
        description="M31A combines multi-provider model routing with open protocols and local extension points without altering the core agent loop."
        badges={
          <>
            <Badge variant="accent" size="sm">NIM · Groq · OpenRouter · TokenRouter</Badge>
            <Badge variant="default" size="sm">MCP · ACP · Telegram</Badge>
          </>
        }
      />

      {/* Interactive Extension & CLI Matrix */}
      <IntegrationsSection />

      {/* 2-Column Detailed Integration Grid */}
      <div className="py-12 md:py-16">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-mono text-accent mb-2">Subsystem specifications</p>
            <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground">
              Supported providers, protocols, and bridges
            </h2>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {integrations.map((integration, idx) => (
              <article key={integration.title} className="ticked lift relative overflow-hidden rounded-large border border-border bg-surface p-6 flex flex-col justify-between gap-4">
                <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[5.5rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">{String(idx + 1).padStart(2, '0')}</span>
                <div className="relative">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <Badge variant="accent" size="sm">{integration.tag}</Badge>
                    <span className="font-mono text-[10px] tabular-nums text-foreground-subtle">{String(idx + 1).padStart(2, '0')} / 06</span>
                  </div>
                  <h3 className="text-xl font-display font-medium text-foreground">{integration.title}</h3>
                  <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{integration.description}</p>
                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-foreground-muted">
                    {integration.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <CodeBlock code={integration.command} language="bash" filename={integration.filename} />
              </article>
            ))}
          </section>

          <nav className="mt-12 pt-6 border-t border-border flex flex-wrap gap-5 text-sm" aria-label="Integration resources">
            <Link className="font-medium text-accent hover:underline inline-flex items-center gap-1" href="/tutorials/telegram-remote-assistant">
              Telegram Remote tutorial <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link className="font-medium text-accent hover:underline inline-flex items-center gap-1" href="/getting-started">
              Getting started <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link className="font-medium text-accent hover:underline inline-flex items-center gap-1" href="/features">
              Feature reference <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <a className="text-foreground-muted hover:text-foreground" href={siteConfig.links.docs} target="_blank" rel="noopener noreferrer">Documentation site</a>
            <a className="text-foreground-muted hover:text-foreground" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">Source repository</a>
          </nav>
        </Container>
      </div>
    </div>
  );
}
