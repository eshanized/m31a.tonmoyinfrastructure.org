import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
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
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Technology Foundation
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Built on proven developer tools.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          M31A favors a small, testable set of technologies: a TypeScript core, a React terminal UI, NIM inference, and local-first state.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-entrance stagger-2">
        {CORE_STACK.map((tech, index) => (
          <Card
            key={tech.name}
            variant="default"
            className="p-5 flex flex-col justify-between animate-entrance"
            style={{ animationDelay: `${120 + index * 40}ms` }}
          >
            <div>
              <span className="badge badge-accent badge-sm mb-2">
                {tech.category}
              </span>
              <h3 className="text-base font-medium text-foreground mb-2 flex items-center justify-between">
                <span>{tech.name}</span>
                <Link
                  href={tech.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-subtle hover:text-foreground p-0.5"
                  aria-label={`${tech.name} external link`}
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                {tech.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10 p-6 md:p-8 rounded-xl card bg-surface-muted border border-border flex flex-col md:flex-row items-center justify-between gap-6 animate-entrance stagger-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-success" />
            <h4 className="text-base font-medium text-foreground">
              npm Workspaces &amp; One Core
            </h4>
          </div>
          <p className="text-sm text-foreground-muted max-w-2xl leading-relaxed">
            The CLI owns interaction, core owns the agent loop and policies, and every front end — TUI, headless mode, ACP, and the VS Code companion — drives the same runtime.
          </p>
        </div>

        <Link
          href="/architecture"
          className="shrink-0 btn btn-primary btn-sm"
        >
          View Full Architecture
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}