import { Check, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata } from '@/lib/seo';

/** Page-specific structured data: ItemList of SoftwareFeature */
export function generateFeaturesStructuredData() {
  const features = [
    {
      '@type': 'SoftwareFeature',
      name: 'M31A Impact Static Dependency Analysis',
      description:
        'Build an incremental local dependency graph using TypeScript AST, JSON manifest parsing, and Python lexical extraction, with LCOV coverage mapping.',
      featureList: [
        '/impact status, /impact index, /impact file, /impact symbol, /impact diff, and /impact explain',
        'impact_analysis agent tool available in default and read-only plan modes',
        'Maps coverage/lcov.info line hits onto affected files and symbols',
        'Directional conflict checks before parallel agent_team tasks',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Multi-Provider Models & Web Retrieval',
      description:
        'Run against NVIDIA NIM, Groq, OpenRouter, TokenRouter, or custom OpenAI-compatible endpoints, plus Exa web search and optional Lightpanda JavaScript rendering.',
      featureList: [
        'Interactive /auth and /model browsing with fuzzy search and favorites',
        'm31a models providers and m31a models list --all',
        'Source-backed web_search via Exa (EXA_API_KEY)',
        'Optional Lightpanda renderer for web_fetch with private-network blocking',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Telegram Remote Assistant',
      description:
        'Control local M31A coding sessions from a private Telegram chat while source code, shell execution, sandboxes, and API keys remain on your machine.',
      featureList: [
        'Guided setup via m31a remote setup with 256-bit gateway secret',
        'Telegram Serverless and Self-Hosted Cloud Relay (m31a remote connect)',
        'Streams ACP progress and inline Approve / Deny tool call buttons',
        '/pair, /new, /status, /cancel, and /model commands in Telegram',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Codebase Exploration & Editing',
      description:
        'Read, search, and modify real code with tools the agent proposes and you approve via ripgrep, glob, targeted reads, and structured patches.',
      featureList: [
        'list_directory, glob, grep_search, read_file, and read_many_files',
        'write_file, replace, and apply_patch for multi-file changes',
        'run_shell_command plus background process monitoring',
        'Native LSP diagnostics and symbol checks',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'History V2 & Context Lifecycle',
      description:
        'Branch-aware local SQLite session history, checkpoints, rewind, and automatic context compression keep long tasks recoverable.',
      featureList: [
        'Branch-aware /resume session browser and /rewind conversation branching',
        'Automatic context compression preserving goals and edited files',
        'SQLite full-text search across previous sessions',
        'Workspace instructions from M31A.md and include directories',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Approval Modes, Worktrees & Sandboxing',
      description:
        'Every tool call passes workspace trust, approval-mode, policy, and optional Seatbelt or container isolation before execution.',
      featureList: [
        'Four approval modes: default, auto_edit, yolo, and plan',
        'Isolated git worktrees for parallel or experimental refactors',
        'macOS Seatbelt profiles: permissive, restrictive, and strict',
        'Docker, Podman, and LXC container sandboxing on macOS and Linux',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Headless CI, ACP, Hub & Scheduling',
      description:
        'Run the same agent non-interactively in CI scripts, over Agent Client Protocol stdio, or through recurring local hub schedules.',
      featureList: [
        '-p / --prompt with plain text, JSON, or stream-json events',
        'm31a --acp JSON-RPC stdio bridge for editor clients',
        'm31a hub and m31a schedule for background recurring tasks',
        'm31a connect for chat connector integrations',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'OS-Native Installers & npm Distribution',
      description:
        'Distribute via npx, global npm install, or standalone OS-native installers powered by Node.js Single Executable Applications.',
      featureList: [
        'npx m31a and npm install --global m31a (Node.js 20+)',
        'macOS .pkg and .dmg installers for Apple Silicon and Intel',
        'Linux .deb, .rpm, and Arch .pkg.tar.zst packages (x86_64 and ARM64)',
        'Windows standalone .exe and .zip with SHA256SUMS verification',
      ],
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: features.map((feature, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareFeature',
        name: feature.name,
        description: feature.description,
        featureList: feature.featureList,
      },
    })),
  };
}

const featuresStructuredData = generateFeaturesStructuredData();

export const metadata = createPageMetadata({
  title: 'Features & Capabilities',
  description:
    'Technical catalog of M31A capabilities: M31A Impact static dependency analysis, multi-provider inference, Telegram Remote Assistant, History V2, sandboxing, headless CI, MCP, and OS-native installers.',
  path: '/features',
  scripts: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(featuresStructuredData).replace(/</g, '\\u003c'),
      id: 'features-structured-data',
    },
  ],
});

export default function FeaturesPage() {
  const deepFeatures = [
    {
      id: 'impact',
      title: 'M31A Impact Static Dependency Engine',
      module: '@m31a/core · impact',
      tag: 'Code intelligence',
      description:
        'Builds a checksum-verified local dependency graph (SemanticDependencyGraph) using TypeScript AST analysis, JSON manifest parsing, and Python lexical extraction, with execution coverage mapping.',
      capabilities: [
        '/impact status, /impact index, /impact file, /impact symbol, /impact diff, and /impact explain',
        'impact_analysis agent tool available in default and read-only plan modes',
        'Maps coverage/lcov.info line hits onto affected files and symbols',
        'Checks static dependencies in both directions before parallel agent_team tasks',
      ],
      command: '/impact explain packages/cli/src/commands/about.ts',
    },
    {
      id: 'providers',
      title: 'Multi-Provider Inference & Web Retrieval',
      module: '@m31a/core · providers',
      tag: 'Models & web',
      description:
        'Built-in support for NVIDIA NIM, Groq, OpenRouter, TokenRouter, and custom OpenAI-compatible endpoints, alongside Exa web search and optional Lightpanda JavaScript rendering.',
      capabilities: [
        'Interactive /auth and /model browsing with fuzzy search and provider switching',
        'm31a models providers and m31a models list --all',
        'Source-backed web_search via Exa (EXA_API_KEY)',
        'Optional Lightpanda web_fetch rendering with private-network blocking',
      ],
      command: 'm31a models providers',
    },
    {
      id: 'remote',
      title: 'Telegram Remote Assistant',
      module: 'm31a remote',
      tag: 'Remote control',
      description:
        'Control your local workspace agent from a private Telegram chat while source code, shell execution, sandboxes, transcripts, and LLM API keys stay strictly on your workstation.',
      capabilities: [
        'Guided onboarding with m31a remote setup and a 256-bit gateway secret',
        'Telegram Serverless or Self-Hosted Cloud Relay (m31a remote connect)',
        'Streams ACP progress and inline Approve / Deny tool call buttons',
        'Manage sessions with /pair, /new, /status, /cancel, and /model',
      ],
      command: 'm31a remote setup && m31a remote connect',
    },
    {
      id: 'exploration',
      title: 'Codebase Exploration & Editing',
      module: '@m31a/core · tools',
      tag: 'Local tools',
      description:
        'Read, search, and modify real code with tools the agent proposes and you approve. Content search uses ripgrep through grep_search, files are discovered with glob, and edits land via replace or apply_patch.',
      capabilities: [
        'list_directory, glob, grep_search, read_file, and read_many_files',
        'write_file, replace, and apply_patch for multi-file changes',
        'run_shell_command plus background process monitoring',
        'Native LSP diagnostics and symbol checks',
      ],
      command: 'm31a "Add a health endpoint and run the tests"',
    },
    {
      id: 'sessions',
      title: 'History V2 & Context Lifecycle',
      module: '@m31a/core · context',
      tag: 'Long-running work',
      description:
        'Work across long sessions without losing direction. Branch-aware SQLite session history, checkpoints, rewind, and automatic context compression keep decisions accessible.',
      capabilities: [
        'Branch-aware /resume session browser and /rewind conversation branching',
        'Automatic context compression as conversations grow',
        'Local SQLite full-text session search across previous work',
        'Workspace instructions from M31A.md and include directories',
      ],
      command: 'm31a --resume latest',
    },
    {
      id: 'isolation',
      title: 'Approval Modes, Worktrees & Sandboxing',
      module: '@m31a/cli · policy',
      tag: 'Guardrails',
      description:
        'Model output never runs directly. Every tool call passes workspace trust, approval-mode, and policy checks, with git worktrees, macOS Seatbelt, or Docker/Podman isolation.',
      capabilities: [
        'Four approval modes: default, auto_edit, yolo, and plan',
        'Isolated git worktrees for parallel or experimental changes',
        'macOS Seatbelt profiles: permissive, restrictive, and strict',
        'Docker, Podman, and LXC container sandboxing on macOS and Linux',
      ],
      command: 'm31a --worktree --sandbox',
    },
    {
      id: 'headless',
      title: 'Headless CI, ACP, MCP & Skills',
      module: '@m31a/cli · extensions',
      tag: 'Automation',
      description:
        'Run the same agent from CI scripts, over ACP stdio, or via recurring local hub schedules, extended with MCP servers, grouped SKILL.md workflows, and JSON lifecycle hooks.',
      capabilities: [
        '-p / --prompt with text, JSON, or stream-json output formats',
        'm31a --acp JSON-RPC stdio bridge for editor clients',
        'm31a mcp, m31a skills, m31a hooks, and m31a extensions',
        'm31a hub and m31a schedule for background recurring runs',
      ],
      command: 'm31a -p "Review this diff for bugs" --output-format stream-json',
    },
    {
      id: 'installers',
      title: 'OS-Native Installers & SEA Binaries',
      module: 'packaging · sea',
      tag: 'Distribution',
      description:
        'Run with npx or npm on Node.js 20+, or download standalone OS-native packages with embedded Node.js SEA and ripgrep — no preinstalled Node.js required.',
      capabilities: [
        'npx m31a and npm install --global m31a',
        'macOS Apple Silicon & Intel (.pkg and .dmg)',
        'Linux x86_64 & ARM64 (.deb, .rpm, Arch .pkg.tar.zst)',
        'Windows x64 standalone .exe and .zip with SHA256SUMS',
      ],
      command: 'npx m31a',
    },
  ];

  return (
    <div className="w-full bg-background py-12 md:py-16">
      <Container size="default">
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-xs font-mono text-foreground-subtle mb-3">
            Capabilities
          </p>
          <h1 className="font-display font-medium text-foreground text-balance">
            A capable terminal agent with guardrails you control
          </h1>
          <p className="mt-4 text-base text-foreground-muted leading-relaxed text-pretty">
            Every capability shares one TypeScript core runtime — available interactively in the Ink TUI, remotely over Telegram, headlessly in CI, or over ACP.
          </p>
        </div>

        <div className="space-y-6">
          {deepFeatures.map((feat) => (
            <Card
              key={feat.id}
              variant="default"
              className="p-5 sm:p-8 bg-surface border border-border"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-border">
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent" size="sm">
                      {feat.tag}
                    </Badge>
                    <span className="text-xs font-mono text-foreground-subtle">
                      {feat.module}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-medium text-foreground">
                    {feat.title}
                  </h2>
                </div>

                <div className="rounded-[8px] bg-[#0b0d14] border border-[#252c3b] px-3 py-2 font-mono text-xs text-[#4cc38a] max-w-full overflow-x-auto self-start shrink-0">
                  <span className="whitespace-nowrap">$ {feat.command}</span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <p className="text-sm text-foreground-muted leading-relaxed max-w-3xl">
                  {feat.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {feat.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-foreground bg-surface-muted p-3 rounded-[8px] border border-border"
                    >
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-[14px] bg-surface-muted border border-border text-center flex flex-col items-center">
          <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2">
            Ready to run M31A in your repository
          </h3>
          <p className="text-sm text-foreground-muted max-w-lg mb-6">
            Launch immediately with npx m31a, download a native OS installer, or browse the full CLI reference.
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
              Quickstart guide
            </Button>
            <Button
              href={`${siteConfig.links.docs}docs/reference/cli`}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              CLI reference
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
