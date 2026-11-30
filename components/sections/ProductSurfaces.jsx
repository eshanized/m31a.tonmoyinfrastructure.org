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
      id: 'ide',
      title: 'VS Code Companion',
      badge: 'Editor Integration',
      badgeVariant: 'default',
      description:
        'A first-party companion extension lives in the monorepo at packages/vscode-ide-companion, bringing the agent closer to the editor alongside ACP integrations.',
      highlights: [
        'Developed in packages/vscode-ide-companion',
        'Shares the same @m31a/core runtime as the CLI',
        'ACP mode for editor and client integrations',
        'Documented in the official extension guide',
      ],
      linkText: 'Read VS Code companion guide',
      linkHref: `${siteConfig.links.docs}docs/guides/vscode-extension`,
      codeSnippet: `m31a --acp
# Extension source:
packages/vscode-ide-companion/`,
    },
  ];

  return (
    <Section id="surfaces" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <Badge variant="default" className="mb-3">
          Interaction Surfaces
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
          Multiple surfaces. One core runtime.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-foreground-muted leading-relaxed text-balance">
          The interactive terminal, headless mode, editor companion, and extension seams all drive the same agent runtime.
        </p>
      </div>

      <div className="space-y-6">
        {surfaces.map((surface, index) => (
          <div
            key={surface.id}
            className={`p-6 sm:p-7 rounded-xl border border-border bg-surface flex flex-col lg:flex-row items-stretch gap-6 ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="flex-1 flex flex-col justify-between space-y-5">
              <div>
                <Badge variant={surface.badgeVariant} className="mb-2.5">
                  {surface.badge}
                </Badge>
                <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">
                  {surface.title}
                </h3>
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed mb-4">
                  {surface.description}
                </p>

                <ul className="space-y-2">
                  {surface.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-foreground flex items-start gap-2"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href={surface.linkHref}
                  className="text-xs sm:text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
                >
                  {surface.linkText}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:w-[48%] flex flex-col justify-center">
              <div className="rounded-lg bg-[#0b0d13] border border-[#222838] p-4 font-mono text-xs text-gray-200 overflow-x-auto">
                <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-[#222838] text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-[#374151]" />
                  <span className="w-2 h-2 rounded-full bg-[#374151]" />
                  <span className="w-2 h-2 rounded-full bg-[#374151]" />
                  <span className="text-[11px] text-gray-500 ml-1">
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
