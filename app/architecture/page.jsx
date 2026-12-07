import { Workflow, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata } from '@/lib/seo';
import LiveVersionText from '@/components/ui/LiveVersionText';

/** Page-specific structured data: TechArticle for architecture documentation */
export function generateArchitectureStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'M31A Architecture & Monorepo',
    description:
      'How M31A is built: an npm-workspaces TypeScript monorepo with @m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools, @m31a/test-utils, and Telegram remote integrations.',
    author: {
      '@type': 'Person',
      name: 'Eshan Roy',
      url: 'https://github.com/eshanized',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Tonmoy Infrastructure & Vision',
      url: 'https://tonmoyinfrastructure.org',
    },
    datePublished: '2026-11-30',
    dateModified: '2026-12-04',
    articleSection: 'Software Architecture',
    keywords: 'M31A, TypeScript, monorepo, npm workspaces, M31A Impact, NVIDIA NIM, Groq, OpenRouter, TokenRouter, Ink TUI',
    about: {
      '@type': 'SoftwareApplication',
      name: 'M31A',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux, Windows, Node.js 20+',
    },
    hasPart: [
      {
        '@type': 'SoftwareModule',
        name: '@m31a/cli',
        description: 'Ink/React terminal UI, yargs command parsing, slash commands, ACP, hub, schedules, and remote CLI.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/core',
        description: 'Agent loop, multi-provider clients, M31A Impact engine, tools, policies, hooks, skills, History V2, and MCP.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/genai',
        description: 'Structural request and response types across supported inference providers.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/devtools',
        description: 'Integrated developer tools inspector.',
      },
      {
        '@type': 'SoftwareModule',
        name: 'Telegram Remote Integrations',
        description: 'integrations/telegram-serverless and integrations/remote-cloud steering local sessions.',
      },
    ],
  };
}

const ARCHITECTURE_LAYERS = [
  {
    layer: '1. Interaction Surfaces',
    items: [
      { name: '@m31a/cli', desc: 'Ink/React terminal UI, yargs parsing, grouped skill activity, slash commands, hub, and schedules.' },
      { name: 'Headless mode', desc: 'Text, JSON, and streaming JSON output from the same agent for scripts and CI.' },
      { name: 'Telegram Remote', desc: 'integrations/telegram-serverless and integrations/remote-cloud with inline approvals.' },
      { name: 'ACP & LSP', desc: 'Agent Client Protocol over stdio for editor clients plus native LSP symbol diagnostics.' },
    ],
  },
  {
    layer: '2. Core Runtime & Intelligence',
    items: [
      { name: '@m31a/core', desc: 'Agent loop, multi-provider adapters, prompt construction, tools, policies, hooks, skills, and services.' },
      { name: 'M31A Impact', desc: 'Checksum-verified SemanticDependencyGraph across TypeScript AST, JSON manifests, Python, and LCOV.' },
      { name: 'Policy engine', desc: 'Approval modes, allow/prompt/deny rules, and confirmation requirements before execution.' },
      { name: 'Context & Web', desc: 'Context compression, Exa web search, and optional Lightpanda JS rendering for web_fetch.' },
    ],
  },
  {
    layer: '3. Providers & Authentication',
    items: [
      { name: 'NVIDIA NIM', desc: 'Default OpenAI-compatible provider with configurable thinking effort and context limits.' },
      { name: 'Groq & OpenRouter', desc: 'Built-in multi-provider adapters switchable at runtime via /model and /auth.' },
      { name: 'TokenRouter & Custom', desc: 'TokenRouter and custom OpenAI-compatible endpoints via env vars or interactive setup.' },
      { name: 'Model discovery', desc: 'Interactive catalog search, favorites, m31a models providers, and m31a models list --all.' },
    ],
  },
  {
    layer: '4. Security & Isolation',
    items: [
      { name: 'Workspace trust', desc: 'Folders must be trusted before file and shell tools act freely.' },
      { name: 'macOS Seatbelt', desc: 'Permissive, restrictive, and strict sandbox-exec profiles, with proxied network variants.' },
      { name: 'Container sandbox', desc: <LiveVersionText prefix="Docker, Podman, or LXC isolation using ghcr.io/eshanized/m31a-sandbox:" suffix="." /> },
      { name: 'Local key isolation', desc: 'Telegram remote uses a 256-bit gateway secret while keys and source stay on your workstation.' },
    ],
  },
  {
    layer: '5. Types, Tooling & Native Packaging',
    items: [
      { name: '@m31a/genai', desc: 'Shared structural request and response types across inference providers.' },
      { name: '@m31a/devtools', desc: 'Integrated developer tools inspector alongside the core runtime.' },
      { name: '@m31a/test-utils', desc: 'Shared test utilities and harness across workspaces.' },
      { name: 'esbuild & SEA Native', desc: 'Single executable binaries plus OS-native .pkg, .dmg, .deb, .rpm, Arch, and .exe installers.' },
    ],
  },
  {
    layer: '6. Persistence & Extension Seams',
    items: [
      { name: 'History V2 (SQLite)', desc: 'Branch-aware conversation history, checkpoints, /rewind, and SQLite FTS search.' },
      { name: 'MCP', desc: 'External servers expose tools, resources, and prompts through a narrow interface.' },
      { name: 'Skills, hooks, extensions', desc: 'SKILL.md skills, JSON lifecycle hooks, and bundled extension packages.' },
      { name: 'Hub & schedule', desc: 'Local background daemon for recurring and scheduled agent runs.' },
    ],
  },
];

const structuredData = generateArchitectureStructuredData();
const metadata = createPageMetadata({
  title: 'Architecture & Monorepo',
  description:
    'How M31A is built: an npm-workspaces TypeScript monorepo with @m31a/cli, @m31a/core, M31A Impact, History V2, multi-provider inference, Telegram remote integrations, and SEA native installers.',
  path: '/architecture',
  scripts: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      id: 'architecture-structured-data',
    },
  ],
});

export { metadata };

export default function ArchitecturePage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <Container size="default">
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-xs font-mono text-foreground-subtle mb-3">
            System Topology
          </p>
          <h1 className="font-display font-medium text-foreground text-balance">
            One core runtime, several ways to run it
          </h1>
          <p className="mt-4 text-base text-foreground-muted leading-relaxed text-pretty">
            M31A is a TypeScript monorepo using npm workspaces. The CLI owns interaction, core owns the agent loop, M31A Impact, and policies, and every front end drives the same runtime.
          </p>
        </div>

        <div className="my-10 p-5 sm:p-7 rounded-[14px] bg-surface border border-border">
          <h2 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
            <Workflow className="w-4 h-4 text-accent" strokeWidth={1.5} />
            Runtime flow
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-4 rounded-[10px] bg-surface-muted border border-border space-y-1.5">
              <span className="font-medium text-foreground block text-xs">
                Interaction
              </span>
              <p className="text-foreground-muted">m31a CLI (Ink TUI)</p>
              <p className="text-foreground-muted">Headless text / JSON / stream-json</p>
              <p className="text-foreground-muted">Telegram Remote · ACP</p>
            </div>

            <div className="p-4 rounded-[10px] bg-accent-subtle border border-accent/30 space-y-1.5">
              <span className="font-medium text-accent block text-xs">
                Core runtime
              </span>
              <p className="text-foreground">@m31a/core agent loop</p>
              <p className="text-foreground">M31A Impact dependency graph</p>
              <p className="text-foreground">NIM · Groq · OpenRouter · TokenRouter</p>
            </div>

            <div className="p-4 rounded-[10px] bg-surface-muted border border-border space-y-1.5">
              <span className="font-medium text-foreground block text-xs">
                Boundaries &amp; state
              </span>
              <p className="text-foreground-muted">Trust · approval modes · sandbox</p>
              <p className="text-foreground-muted">SQLite History V2 &amp; checkpoints</p>
              <p className="text-foreground-muted">MCP · skills · hooks · hub</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <div key={layer.layer} className="space-y-3">
              <h3 className="text-base sm:text-lg font-medium text-foreground border-b border-border pb-2">
                {layer.layer}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {layer.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-4 rounded-[10px] bg-surface border border-border flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-mono font-medium text-accent block mb-1.5">
                        {item.name}
                      </span>
                      <p className="text-xs text-foreground-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-[14px] bg-surface-muted border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-medium text-foreground">
              Deepen your understanding
            </h4>
            <p className="text-xs text-foreground-muted mt-1">
              Read the architecture reference and Roadmap Phases 0–6 in the repository and official documentation.
            </p>
          </div>
          <Button
            href={`${siteConfig.links.docs}docs/reference/architecture`}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
          >
            Architecture docs
          </Button>
        </div>
      </Container>
    </div>
  );
}
