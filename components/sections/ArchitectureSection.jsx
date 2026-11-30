import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

const CORE_STACK = [
  {
    name: 'TypeScript',
    category: 'Core Language',
    description: 'Typed monorepo packages with ESLint-enforced import boundaries between workspaces.',
    link: 'https://www.typescriptlang.org/',
  },
  {
    name: 'Node.js 20+',
    category: 'Runtime',
    description: 'The required runtime for the published m31a CLI, available from npm or via npx.',
    link: 'https://nodejs.org/',
  },
  {
    name: 'Ink & React',
    category: 'Terminal UI',
    description: 'React components rendered in the terminal: streaming transcripts, palette, and slash commands.',
    link: 'https://github.com/vadimdemedes/ink',
  },
  {
    name: 'NVIDIA NIM',
    category: 'Inference',
    description: 'OpenAI-compatible endpoint with configurable thinking effort and context limits.',
    link: 'https://build.nvidia.com/',
  },
  {
    name: 'npm Workspaces',
    category: 'Monorepo',
    description: 'CLI, core, genai, devtools, test-utils, and a VS Code companion in one repository.',
    link: 'https://docs.npmjs.com/cli/v11/using-npm/workspaces',
  },
  {
    name: 'SQLite',
    category: 'Local State',
    description: 'Session records, checkpoints, and a local session search index stored under your config directory.',
    link: 'https://www.sqlite.org/',
  },
  {
    name: 'MCP & ACP',
    category: 'Integration Protocols',
    description: 'External tools, resources, and prompts via MCP; editor clients via Agent Client Protocol.',
    link: 'https://modelcontextprotocol.io/',
  },
  {
    name: 'Sandbox Providers',
    category: 'Containment',
    description: 'macOS Seatbelt profiles plus Docker, Podman, and LXC container isolation.',
    link: `${siteConfig.links.docs}docs/guides/sandboxing`,
  },
];

export default function ArchitectureSection() {
  return (
    <Section id="architecture" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <Badge variant="default" className="mb-3">
          Technology Foundation
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
          Built on proven developer tools.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-foreground-muted leading-relaxed text-balance">
          M31A favors a small, testable set of technologies: a TypeScript core, a React terminal UI, NIM inference, and local-first state.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {CORE_STACK.map((tech) => (
          <div
            key={tech.name}
            className="p-4 rounded-lg bg-surface border border-border flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider font-medium text-accent block mb-1">
                {tech.category}
              </span>
              <h3 className="text-sm font-semibold text-foreground mb-1.5 flex items-center justify-between">
                <span>{tech.name}</span>
                <Link
                  href={tech.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-subtle hover:text-foreground p-0.5"
                  aria-label={`${tech.name} external link`}
                >
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </h3>
              <p className="text-xs text-foreground-muted leading-relaxed">
                {tech.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-5 sm:p-6 rounded-xl bg-surface-muted border border-border flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <h4 className="text-sm font-semibold text-foreground">
              npm Workspaces &amp; One Core
            </h4>
          </div>
          <p className="text-xs text-foreground-muted max-w-2xl leading-relaxed">
            The CLI owns interaction, core owns the agent loop and policies, and every front end — TUI, headless mode, ACP, and the VS Code companion — drives the same runtime.
          </p>
        </div>

        <Link
          href="/architecture"
          className="shrink-0 px-4 py-2 rounded-lg bg-foreground text-background text-xs font-medium hover:bg-foreground/90 transition-colors inline-flex items-center gap-1.5"
        >
          View Full Architecture
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </Section>
  );
}
