import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { siteConfig } from '@/lib/site-config';

const CORE_STACK = [
  {
    name: 'TypeScript & Workspaces',
    category: 'Monorepo',
    description: 'Typed packages (@m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools, @m31a/test-utils) with strict lint boundaries.',
    link: 'https://www.typescriptlang.org/',
  },
  {
    name: 'SEA Native & Node.js 20+',
    category: 'Distribution',
    description: 'OS-native installers embed Node.js SEA and ripgrep; npm and npx installs run on Node.js 20+.',
    link: siteConfig.links.installationGuide,
  },
  {
    name: 'Ink & React',
    category: 'Terminal UI',
    description: 'Interactive terminal UI with streaming transcripts, grouped skill activity, command palette, and slash commands.',
    link: 'https://github.com/vadimdemedes/ink',
  },
  {
    name: 'Multi-Provider Inference',
    category: 'Models',
    description: 'Built-in adapters for NVIDIA NIM, Groq, OpenRouter, TokenRouter, and custom OpenAI-compatible endpoints.',
    link: siteConfig.links.nvidiaNim,
  },
  {
    name: 'M31A Impact Graph',
    category: 'Static Analysis',
    description: 'Checksum-verified local dependency graph parsing TypeScript AST, JSON manifests, Python modules, and LCOV coverage.',
    link: siteConfig.links.impactGuide,
  },
  {
    name: 'SQLite & History V2',
    category: 'Local State',
    description: 'Branch-aware conversation history, checkpoints, rewind, and full-text session search stored locally.',
    link: 'https://www.sqlite.org/',
  },
  {
    name: 'MCP, ACP & Telegram',
    category: 'Integrations',
    description: 'External tools via MCP, editor bridges via ACP, and remote approvals via Telegram Serverless or Cloud Relay.',
    link: siteConfig.links.telegramGuide,
  },
  {
    name: 'Sandbox Providers',
    category: 'Containment',
    description: 'macOS Seatbelt profiles plus Docker, Podman, and LXC container isolation around shell and file tools.',
    link: `${siteConfig.links.docs}docs/guides/sandboxing`,
  },
];

export default function ArchitectureSection() {
  return (
    <Section id="architecture" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Technology Foundation
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Built on proven developer tools
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          M31A stays local-first and testable: a TypeScript core, an Ink terminal UI, static AST dependency indexing, and SQLite session state.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CORE_STACK.map((tech) => (
          <Card
            key={tech.name}
            variant="default"
            className="p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-accent">
                  {tech.category}
                </span>
                <a
                  href={tech.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-subtle hover:text-foreground p-1 -mr-1 transition-colors"
                  aria-label={`${tech.name} documentation`}
                >
                  <ExternalLink className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
              <h3 className="text-base font-medium text-foreground mb-2">
                {tech.name}
              </h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                {tech.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-[14px] bg-surface-muted border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            <h4 className="font-medium text-foreground">
              One runtime across every surface
            </h4>
          </div>
          <p className="text-sm text-foreground-muted max-w-2xl leading-relaxed">
            @m31a/cli handles interaction, @m31a/core owns the agent loop, M31A Impact, policies, and History V2, and integrations extend into Telegram and ACP clients.
          </p>
        </div>

        <Link
          href="/architecture"
          className="shrink-0 btn btn-primary btn-sm"
        >
          View architecture
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
