import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

export default function ProductSurfaces() {
  const surfaces = [
    {
      id: 'cli',
      title: 'M31A CLI & Ink TUI',
      badge: 'Terminal-First Interface',
      badgeVariant: 'accent',
      description:
        'An interactive terminal UI built with React and Ink, plus a full yargs CLI. The same agent is available as a conversational session or a single non-interactive command.',
      highlights: [
        'Streaming transcript with slash commands and a command palette',
        'Model switching and session resume from the keyboard',
        'Global flags for worktrees, sandboxing, approval mode, and include directories',
        'List models with --list-models and pick one with -m',
      ],
      linkText: 'Explore CLI features',
      linkHref: '/features',
      codeSnippet: `m31a
m31a --list-models
m31a -m nvidia/nemotron-3-ultra-550b-a55b`,
    },
    {
      id: 'runtime',
      title: 'M31A Core Runtime',
      badge: '@m31a/core',
      badgeVariant: 'accent',
      description:
        'The TypeScript runtime that powers every surface: agent loop, NVIDIA NIM client, prompt construction, typed tools, policies, hooks, skills, and local persistence.',
      highlights: [
        'OpenAI-compatible NIM client with configurable thinking effort',
        'Tool calls pass policy, approval, and hook checks before execution',
        'Context compression, checkpoints, and SQLite session search',
        'Workspace context from M31A.md and include directories',
      ],
      linkText: 'Read architecture deep-dive',
      linkHref: '/architecture',
      codeSnippet: `npm install -g m31a   # Node.js >= 20
export NVIDIA_API_KEY="nvapi-..."
m31a --approval-mode plan`,
    },
    {
      id: 'headless',
      title: 'Headless & CI Mode',
      badge: 'Text · JSON · Stream',
      badgeVariant: 'default',
      description:
        'Run one-shot tasks from scripts and automation. Prompt mode produces plain text, structured JSON, or a streaming JSON event sequence.',
      highlights: [
        '-p / --prompt runs a task without the interactive UI',
        '--output-format json returns structured results',
        '--output-format stream-json streams events for live processing',
        'Works with the same tools, policies, and sandbox as the TUI',
      ],
      linkText: 'Read headless CI guide',
      linkHref: `${siteConfig.links.docs}docs/tutorials/headless-ci`,
      codeSnippet: `m31a -p "Explain this codebase"
m31a -p "Review the diff" --output-format json
m31a -p "Run tests" --output-format stream-json`,
    },
    {
      id: 'extensions',
      title: 'Extension Points',
      badge: 'MCP · Skills · Hooks · ACP',
      badgeVariant: 'default',
      description:
        'Attach new capabilities through narrow interfaces instead of forking the agent loop: MCP servers, skills, hooks, custom extensions, ACP, and a local background hub.',
      highlights: [
        'MCP servers contribute tools, resources, and prompts',
        'SKILL.md skills activate on demand',
        'JSON lifecycle hooks and bundled extensions',
        'Hub, schedules, and chat connectors via CLI subcommands',
      ],
      linkText: 'Inspect extension model',
      linkHref: `${siteConfig.links.docs}docs/concepts/extension-model`,
      codeSnippet: `m31a mcp
m31a skills
m31a hooks
m31a hub`,
    },
    {
      id: 'impact',
      title: 'M31A Impact',
      badge: 'Local Code Intelligence',
      badgeVariant: 'accent',
      description:
        'A local dependency-analysis subsystem that indexes supported code and manifests so developers and the agent can inspect likely change impact before editing.',
      highlights: [
        'Incremental local graph for TypeScript, JSON manifests, and Python lexical extraction',
        'Query files, symbols, diffs, index status, and dependency paths',
        'Map LCOV execution evidence to indexed files and symbol ranges',
        'Use dependency signals to check team task boundaries before parallel work',
      ],
      linkText: 'Explore the architecture',
      linkHref: '/architecture',
      codeSnippet: 'm31a\n/impact status\n/impact explain',
    },
  ];

  return (
    <Section id="surfaces" spacing="default" background="surface">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Interaction Surfaces
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Multiple surfaces. One core runtime.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          The interactive terminal, headless execution, and supported protocol and extension surfaces all use the same core runtime.
        </p>
      </div>

      <div className="space-y-6">
        {surfaces.map((surface, index) => (
          <div
            key={surface.id}
            className={`card p-6 md:p-8 flex flex-col lg:flex-row items-stretch gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} animate-entrance ${index === 0 ? 'stagger-1' : index === 1 ? 'stagger-2' : 'stagger-3'}`}
          >
            <div className="flex-1 flex flex-col justify-between space-y-6">
              <div>
                <Badge variant={surface.badgeVariant} className="mb-3">
                  {surface.badge}
                </Badge>
                <h3 className="text-lg md:text-xl font-display font-medium text-foreground mb-3">
                  {surface.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed mb-5 max-w-xl">
                  {surface.description}
                </p>

                <ul className="space-y-2.5">
                  {surface.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-foreground flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href={surface.linkHref}
                  className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
                >
                  {surface.linkText}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:w-[48%] flex flex-col justify-center">
              <div className="terminal-window p-4 font-mono text-xs text-gray-200 overflow-x-auto">
                <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-[#222838] text-gray-400">
                  <span className="terminal-dot" />
                  <span className="terminal-dot" />
                  <span className="terminal-dot" />
                  <span className="text-[10px] text-gray-500 ml-1">
                    {surface.id}.preview
                  </span>
                </div>
                <pre className="text-gray-300 leading-relaxed overflow-x-auto whitespace-pre">
                  <code>{surface.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}