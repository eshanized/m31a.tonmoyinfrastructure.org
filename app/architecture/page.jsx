import { Workflow, ArrowRight, ExternalLink } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import PageHeader from '@/components/ui/PageHeader';
import JsonLd from '@/components/seo/JsonLd';
import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import LiveVersionText from '@/components/ui/LiveVersionText';
import Reveal from '@/components/fx/Reveal';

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
    dateModified: '2026-12-08',
    articleSection: 'Software Architecture',
    keywords: 'M31A, TypeScript, monorepo, npm workspaces, M31A Impact, Engineering Workspace, NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, Ink TUI',
    about: {
      '@type': 'SoftwareApplication',
      name: 'M31A',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows',
      runtimePlatform: 'Node.js 20+',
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
        description: 'Agent runtime, multi-provider clients, M31A Impact engine, tools, policies, hooks, skills, History V2, and MCP.',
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
      { name: 'Context & Web', desc: 'Context compression preserving <clarification_state>, Lightpanda web_fetch, and experimental Chrome Browser Agent.' },
    ],
  },
  {
    layer: '3. Providers & Authentication',
    items: [
      { name: 'NVIDIA NIM', desc: 'Default OpenAI-compatible provider with configurable thinking effort and context limits.' },
      { name: 'Groq & OpenRouter', desc: 'Built-in multi-provider adapters with live OpenRouter daily quota & RPM telemetry.' },
      { name: 'TokenRouter, OrcaRouter & Cloudflare', desc: 'First-class adapters plus custom OpenAI-compatible endpoints and independent embeddings.' },
      { name: 'Model discovery', desc: 'Interactive catalog search, favorites, m31a models providers, and m31a models list --all.' },
    ],
  },
  {
    layer: '4. Security & Isolation',
    items: [
      { name: 'Workspace trust', desc: 'Folders must be trusted before file and shell tools act freely.' },
      { name: 'Windows AppContainer', desc: 'Fail-closed capability-less AppContainer profile and Firewall denial when networkAccess is false.' },
      { name: 'Container sandbox', desc: <LiveVersionText prefix="Docker, Podman, or LXC isolation with persistent ~/.m31a/sandbox-runtime via ghcr.io/eshanized/m31a-sandbox:" suffix="." /> },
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

const ROADMAP_MILESTONES = [
  { id: '0', title: 'Baseline & Architecture Audit', scope: 'Inventory subsystems, define interfaces, establish reproducible baselines.', est: '1–2 weeks' },
  { id: '1', title: 'M31A Impact Maturity', scope: 'Harden incremental indexing, symbol/module extraction, change-set analysis, and confidence.', est: '4–6 weeks' },
  { id: '2', title: 'Engineering Intelligence', scope: 'Structured repository context, explainable impact reports, change-risk signals, and cache invalidation.', est: '3–5 weeks' },
  { id: '3', title: 'Autonomous Execution Runtime', scope: 'Persistent task graphs, dependency-aware scheduling, bounded concurrency, checkpoints, and recovery.', est: '4–6 weeks' },
  { id: '4', title: 'Verification Intelligence', scope: 'Track acceptance criteria and test/build evidence; impact-informed test selection and independent review.', est: '3–5 weeks' },
  { id: '5', title: 'M31A Agent Orchestra', scope: 'Coordinate specialist agents with bounded permissions, isolated workspaces, and conflict detection.', est: '4–6 weeks' },
  { id: '6', title: 'Engineering Workspace UI', scope: 'Deliver Overview, Session, Impact, Execution, Changes, and Verification views driven by stable APIs.', est: '3–5 weeks' },
];

const structuredData = generateArchitectureStructuredData();
const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Architecture', href: '/architecture' },
]);
const metadata = createPageMetadata({
  title: 'Architecture & Monorepo',
  description:
    'Inspect the M31A TypeScript monorepo (@m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools), runtime layers, and public roadmap.',
  path: '/architecture',
});

export { metadata };

export default function ArchitecturePage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />

      <PageHeader
        eyebrow="System Topology · npm workspaces"
        title="One core runtime, several ways to run it"
        description="M31A is a TypeScript monorepo using npm workspaces. The CLI owns interaction, core owns the agent loop, M31A Impact, and policies, and every front end drives the same runtime."
        badges={
          <>
            <Badge variant="accent" size="sm">5 workspace packages</Badge>
            <Badge variant="default" size="sm">TypeScript 5.8 · Node.js 20+</Badge>
          </>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <Reveal>
          <div className="panel-night ticked mb-10 overflow-hidden rounded-large border p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-dark pb-3 mb-4">
              <h2 className="text-lg font-display font-medium text-foreground flex items-center gap-2">
                <Workflow className="w-4 h-4 text-accent" strokeWidth={1.5} />
                Runtime flow
              </h2>
              <span className="font-mono text-[10px] text-foreground-subtle">signal path · interface → core → boundaries</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-large bg-surface-dark border border-border-dark space-y-1.5">
                <span className="font-medium text-foreground block text-xs">
                  Interaction
                </span>
                <p className="text-foreground-muted">m31a CLI (Ink TUI &amp; /space)</p>
                <p className="text-foreground-muted">Headless text / JSON / stream-json</p>
                <p className="text-foreground-muted">Telegram Remote · ACP</p>
              </div>

              <div className="p-4 rounded-large bg-[#1c2d21] border border-accent/50 space-y-1.5">
                <span className="font-medium text-accent block text-xs">
                  Core runtime
                </span>
                <p className="text-foreground">@m31a/core agent loop</p>
                <p className="text-foreground">M31A Impact &amp; ClarificationHandoffRegistry</p>
                <p className="text-foreground">NIM · Groq · OpenRouter · TokenRouter · Orca · CF</p>
              </div>

              <div className="p-4 rounded-large bg-surface-dark border border-border-dark space-y-1.5">
                <span className="font-medium text-foreground block text-xs">
                  Boundaries &amp; state
                </span>
                <p className="text-foreground-muted">Trust · AppContainer · Seatbelt · Docker</p>
                <p className="text-foreground-muted">SQLite History V2 &amp; OpenCode import</p>
                <p className="text-foreground-muted">MCP · skills · hooks · hub</p>
              </div>
            </div>
          </div>
          </Reveal>

          <div className="mb-12">
            <AgentWorkflow />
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
                      className="lift p-4 rounded-large bg-surface border border-border flex flex-col justify-between"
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

          {/* 7-Milestone Public Roadmap from README.md */}
          <Card variant="default" ticked className="mt-12 overflow-hidden">
            <div className="px-5 py-4 border-b border-border bg-surface-muted/60 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-foreground">
                Public engineering roadmap (Phases 0–6)
              </span>
              <a
                href={siteConfig.links.roadmap}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1"
              >
                ROADMAP.md
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <div className="divide-y divide-border">
              {ROADMAP_MILESTONES.map((m) => (
                <div key={m.id} className="p-4 md:px-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 text-sm">
                  <div className="sm:w-64 shrink-0 flex items-baseline gap-2.5">
                    <span className="text-xs font-mono text-accent tabular-nums">0{m.id}</span>
                    <span className="font-medium text-foreground">{m.title}</span>
                  </div>
                  <p className="text-foreground-muted flex-1">{m.scope}</p>
                  <span className="text-xs font-mono text-foreground-subtle tabular-nums shrink-0">{m.est}</span>
                </div>
              ))}
            </div>
          </Card>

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
              variant="accent"
              size="md"
              icon={ArrowRight}
              iconPosition="right"
            >
              Architecture docs
            </Button>
          </div>
        </Container>
      </div>
    </div>
  );
}
