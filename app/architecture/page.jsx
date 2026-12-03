import { Workflow, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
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
    description: 'How M31A is built: an npm-workspaces TypeScript monorepo with @m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools, and a VS Code companion, driven by NVIDIA NIM.',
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
    dateModified: '2026-11-30',
    articleSection: 'Software Architecture',
    keywords: 'M31A, TypeScript, monorepo, npm workspaces, NVIDIA NIM, agentic coding, Ink TUI',
    about: {
      '@type': 'SoftwareApplication',
      name: 'M31A',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Node.js 20+',
    },
    hasPart: [
      {
        '@type': 'SoftwareModule',
        name: '@m31a/cli',
        description: 'Ink/React terminal UI, yargs command parsing, slash commands, ACP, hub, schedules, and connectors.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/core',
        description: 'Agent loop, NVIDIA NIM client, prompt construction, tools, policies, hooks, skills, and services.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/genai',
        description: 'Structural request and response types bridged to NVIDIA NIM.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/devtools',
        description: 'Integrated developer tools inspector.',
      },
      {
        '@type': 'SoftwareModule',
        name: 'VS Code Companion',
        description: 'Editor integration driving the shared runtime.',
      },
    ],
  };
}

const ARCHITECTURE_LAYERS = [
  {
    layer: '1. Interaction Surfaces',
    items: [
      { name: '@m31a/cli', desc: 'Ink/React terminal UI, yargs command parsing, slash commands, ACP, hub, schedules, and connectors.' },
      { name: 'Headless mode', desc: 'Text, JSON, and streaming JSON output from the same agent for scripts and CI.' },
      { name: 'VS Code companion', desc: 'Editor integration in packages/vscode-ide-companion, driving the shared runtime.' },
      { name: 'ACP', desc: 'Agent Client Protocol over stdio for client and editor integrations.' },
    ],
  },
  {
    layer: '2. Core Runtime',
    items: [
      { name: '@m31a/core', desc: 'Agent loop, NVIDIA NIM client, prompt construction, tools, policies, hooks, skills, and services.' },
      { name: 'Tool system', desc: 'Typed file, search, shell, web, planning, and MCP tool declarations in packages/core/src/tools.' },
      { name: 'Policy engine', desc: 'Approval modes, allow/prompt/deny rules, and confirmation requirements before execution.' },
      { name: 'Context', desc: 'Compression, checkpoints, rewind, and project memory from M31A.md and include directories.' },
    ],
  },
  {
    layer: '3. Provider & Authentication',
    items: [
      { name: 'NVIDIA NIM', desc: 'OpenAI-compatible endpoint with configurable thinking effort and context limits.' },
      { name: 'NVIDIA_API_KEY', desc: 'API key authentication, also configurable interactively with /auth.' },
      { name: 'Model configs', desc: 'Model selection with -m / --model and discovery with --list-models.' },
    ],
  },
  {
    layer: '4. Security & Isolation',
    items: [
      { name: 'Workspace trust', desc: 'Folders must be trusted before file and shell tools act freely.' },
      { name: 'macOS Seatbelt', desc: 'Permissive, restrictive, and strict sandbox-exec profiles, with proxied network variants.' },
      { name: 'Container sandbox', desc: <LiveVersionText prefix="Docker, Podman, or LXC isolation using ghcr.io/eshanized/m31a-sandbox:" suffix="." /> },
      { name: 'Tool sandboxing', desc: 'Optional per-tool isolation and configurable path/network access.' },
    ],
  },
  {
    layer: '5. Types, Tooling & Packaging',
    items: [
      { name: '@m31a/genai', desc: 'Structural request and response types bridged to NVIDIA NIM.' },
      { name: '@m31a/devtools', desc: 'Integrated developer tools inspector.' },
      { name: '@m31a/test-utils', desc: 'Shared test utilities and harness across workspaces.' },
      { name: 'esbuild & SEA', desc: 'Single bundle entry point plus standalone executables for Linux, macOS, and Windows.' },
    ],
  },
  {
    layer: '6. Persistence & Extension Seams',
    items: [
      { name: 'Local sessions', desc: 'Session records, checkpoints, and a SQLite session search index under the user config directory.' },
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
    'How M31A is built: an npm-workspaces TypeScript monorepo with @m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools, and a VS Code companion, driven by NVIDIA NIM.',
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
        <div className="max-w-3xl mb-12">
          <Badge variant="default" className="mb-3">
            System Topology
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
            One core runtime. Several ways to use it.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-foreground-muted leading-relaxed text-balance">
            M31A is a TypeScript monorepo using npm workspaces. The CLI owns interaction, core owns the agent loop and policies, and every front end drives the same runtime.
          </p>
        </div>

        <div className="my-10 p-6 sm:p-7 rounded-xl bg-surface border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Workflow className="w-4 h-4 text-accent" />
            Runtime Flow
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs font-mono">
            <div className="p-3.5 rounded-lg bg-surface-muted border border-border space-y-1.5">
              <span className="font-medium text-foreground block uppercase text-[10px] tracking-wider">
                Interaction
              </span>
              <p className="text-foreground-muted">m31a CLI (Ink TUI)</p>
              <p className="text-foreground-muted">Headless text / JSON / stream-json</p>
              <p className="text-foreground-muted">VS Code companion · ACP</p>
            </div>

            <div className="p-3.5 rounded-lg bg-accent-subtle/50 border border-accent/20 space-y-1.5">
              <span className="font-medium text-accent block uppercase text-[10px] tracking-wider">
                Core Runtime
              </span>
              <p className="text-foreground">@m31a/core agent loop</p>
              <p className="text-foreground">NVIDIA NIM client</p>
              <p className="text-foreground">Tools · policies · hooks · skills</p>
            </div>

            <div className="p-3.5 rounded-lg bg-surface-muted border border-border space-y-1.5">
              <span className="font-medium text-foreground block uppercase text-[10px] tracking-wider">
                Boundaries &amp; State
              </span>
              <p className="text-foreground">Trust · approval modes · sandbox</p>
              <p className="text-foreground">SQLite sessions &amp; checkpoints</p>
              <p className="text-foreground">MCP · extensions · hub</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <div key={layer.layer} className="space-y-3">
              <h3 className="text-base sm:text-lg font-semibold text-foreground border-b border-border pb-2">
                {layer.layer}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {layer.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-3.5 rounded-lg bg-surface border border-border flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-mono font-medium text-accent block mb-1">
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

        <div className="mt-12 p-6 rounded-xl bg-surface-muted border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-foreground">
              Deepen your understanding
            </h4>
            <p className="text-xs text-foreground-muted mt-0.5">
              Read the architecture guide and the CLI reference in the official documentation.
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
            Architecture Docs
          </Button>
        </div>
      </Container>
    </div>
  );
}