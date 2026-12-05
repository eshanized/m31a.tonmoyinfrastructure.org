import { Check, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

/** Page-specific structured data describing the product's published capabilities. */
export function generateFeaturesStructuredData() {
  const features = [
    'Codebase exploration and patch-based editing',
    'Session history, checkpoints, rewind, and context management',
    'Git worktrees and optional execution sandboxing',
    'Approval modes and configurable tool policies',
    'Headless execution with text, JSON, and streaming JSON output',
    'Model Context Protocol (MCP) servers and external tools',
    'Agent Skills, lifecycle hooks, and extensions',
    'Local hub, scheduled runs, chat connectors, and Agent Client Protocol (ACP)',
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': siteConfig.url + '#software',
    name: siteConfig.fullName,
    url: siteConfig.url,
    description: siteConfig.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS, Windows',
    runtimePlatform: 'Node.js 20+ for npm installations',
    softwareVersion: siteConfig.version,
    license: 'https://opensource.org/license/mit',
    featureList: features,
  };
}

const featuresStructuredData = generateFeaturesStructuredData();

export const metadata = createPageMetadata({
  title: 'Features & Capabilities',
  description:
    'Technical catalog of M31A capabilities: codebase exploration and editing, session context, git worktrees, approval modes, headless output, MCP servers, skills, hooks, extensions, hub, scheduling, and ACP.',
  path: '/features',
});

export default function FeaturesPage() {
  const deepFeatures = [
    {
      id: 'exploration',
      title: 'Codebase Exploration & Editing',
      module: '@m31a/core · tools',
      tag: 'Local Tools',
      description:
        'Read, search, and change real code with tools the agent proposes and you approve. Content search uses ripgrep through grep_search, files are discovered with glob, and edits land via replace or structured apply_patch.',
      capabilities: [
        'list_directory, glob, grep_search, read_file, and read_many_files',
        'write_file, replace, and apply_patch for multi-file changes',
        'run_shell_command plus background process monitoring',
        'Web context with web_search and web_fetch when needed',
      ],
      command: 'm31a "Add a health endpoint and run the tests"',
    },
    {
      id: 'sessions',
      title: 'Session & Context Management',
      module: '@m31a/core · context',
      tag: 'Long-Running Work',
      description:
        'Work across long sessions without losing the plot. Local SQLite-backed session history, checkpoints, rewind, and automatic context compression keep goals and decisions available as a repository changes.',
      capabilities: [
        'Checkpoint, resume, and rewind with /chat, /resume, and /rewind',
        'Automatic context compression as conversations grow',
        'Local session search across previous work',
        'Workspace instructions from M31A.md and include directories',
      ],
      command: 'm31a --resume latest',
    },
    {
      id: 'isolation',
      title: 'Git Worktrees & Sandboxing',
      module: '@m31a/cli · workspace',
      tag: 'Isolation',
      description:
        'Keep experiments away from your working branch and contain tool execution. Worktree mode gives the agent an isolated git worktree; sandbox mode adds macOS Seatbelt or a Docker/Podman container boundary.',
      capabilities: [
        'Isolated git worktrees for parallel or risky changes',
        'macOS Seatbelt profiles: permissive, restrictive, and strict',
        'Docker and Podman container sandboxing on macOS and Linux',
        'Proxied networking for sandboxed runs',
      ],
      command: 'm31a --worktree --sandbox',
    },
    {
      id: 'approval',
      title: 'Approval Modes & Policy',
      module: '@m31a/core · policy',
      tag: 'Guardrails',
      description:
        'Model output never runs directly. Every tool call passes confirmation, approval-mode, and policy checks before it touches your files, with plan mode available for read-only analysis.',
      capabilities: [
        'Four approval modes: default, auto_edit, yolo, and plan',
        'Allow, prompt, and deny policy rules for commands and tools',
        'Workspace trust prompt on first run of a folder',
        'Lifecycle hooks for JSON-in/JSON-out policy automation',
      ],
      command: 'm31a --approval-mode plan',
    },
    {
      id: 'headless',
      title: 'Headless & Structured Output',
      module: '@m31a/cli · yargs',
      tag: 'Automation',
      description:
        'Run the same agent from CI and scripts. Prompt mode executes a single task non-interactively and can emit plain text, structured JSON, or streaming JSON events.',
      capabilities: [
        '-p / --prompt for one-shot non-interactive runs',
        '--output-format json for structured results',
        '--output-format stream-json for live event streams',
        'Ideal for automated review, triage, and documentation tasks',
      ],
      command: 'm31a -p "Review this diff for bugs" --output-format stream-json',
    },
    {
      id: 'mcp',
      title: 'MCP Servers & External Tools',
      module: '@m31a/core · mcp',
      tag: 'Extensibility',
      description:
        'Connect Model Context Protocol servers to expose additional tools, resources, and prompts to the agent. MCP tools are prefixed with the server name so their origin is always clear.',
      capabilities: [
        'Manage servers with m31a mcp',
        'Discover and read resources from connected servers',
        'Use MCP tools alongside built-in file and shell tools',
        'Configure servers in project or user settings',
      ],
      command: 'm31a mcp',
    },
    {
      id: 'skills',
      title: 'Skills, Hooks & Extensions',
      module: '@m31a/core · skills',
      tag: 'Customization',
      description:
        'Package repeatable workflows as skills, react to lifecycle events with hooks, and bundle commands, policies, themes, and MCP config into installable extensions.',
      capabilities: [
        'SKILL.md with front matter, activated on demand',
        'JSON-in/JSON-out hooks on lifecycle events',
        'Extensions bundle commands, skills, MCP, and policies',
        'Manage everything with m31a skills, hooks, and extensions',
      ],
      command: 'm31a skills && m31a hooks && m31a extensions',
    },
    {
      id: 'hub',
      title: 'Hub, Scheduling & Connectors',
      module: '@m31a/cli · services',
      tag: 'Background Work',
      description:
        'Run recurring agent work through a local background hub, schedule future runs, and bridge chat connectors into the same runtime.',
      capabilities: [
        'm31a hub manages the local background daemon',
        'm31a schedule creates and lists scheduled runs',
        'm31a connect manages chat connector bridges',
        'ACP mode (--acp) for editor and client integrations',
      ],
      command: 'm31a hub && m31a schedule',
    },
  ];

  return (
    <div className="w-full bg-background py-12 md:py-16">
      <JsonLd data={featuresStructuredData} />
      <Container size="default">
        <div className="max-w-3xl mb-12">
          <Badge variant="default" className="mb-3">
            Features
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
            A capable agent with guardrails you control.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-foreground-muted leading-relaxed text-balance">
            M31A is a TypeScript CLI built on a single core runtime. Every capability here is available interactively in the terminal, headlessly in CI, or through an editor companion.
          </p>
        </div>

        <div className="space-y-6">
          {deepFeatures.map((feat) => (
            <Card
              key={feat.id}
              variant="default"
              className="p-6 sm:p-7 bg-surface border border-border"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-border">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-medium text-accent bg-accent-subtle px-2 py-0.5 rounded border border-accent/20">
                      {feat.tag}
                    </span>
                    <span className="text-xs font-mono text-foreground-subtle">
                      {feat.module}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
                    {feat.title}
                  </h2>
                </div>

                <div className="rounded-lg bg-[#0b0d13] border border-[#222838] px-3 py-1.5 font-mono text-xs text-emerald-400 shrink-0 self-start">
                  $ {feat.command}
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  {feat.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {feat.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-foreground bg-surface-muted/50 p-2.5 rounded-md border border-border"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-surface-muted border border-border text-center flex flex-col items-center">
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
            Ready to try M31A in your repository?
          </h3>
          <p className="text-xs sm:text-sm text-foreground-muted max-w-lg mb-5">
            Install with one command, then follow the quickstart or browse the full CLI reference.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              href={`${siteConfig.links.docs}docs/getting-started/quickstart`}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              icon={ArrowRight}
              iconPosition="right"
            >
              Quickstart Guide
            </Button>
            <Button
              href={`${siteConfig.links.docs}docs/reference/cli`}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              CLI Reference
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}