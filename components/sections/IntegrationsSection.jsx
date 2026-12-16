'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import { siteConfig } from '@/lib/site-config';

const TABS = [
  {
    id: 'extensions',
    name: 'Skills, Hooks & Workspace',
    package: '@m31a/cli',
    install: 'npx m31a',
    href: `${siteConfig.links.docs}docs/concepts/extension-model`,
    highlights: [
      'SKILL.md skills activate on demand and group in the activity UI',
      'JSON-in/JSON-out hooks on lifecycle events',
      'Engineering Workspace (.m31a/.space/) tracks specs, ADRs & validation',
      'Manage everything from m31a skills, hooks, space, and extensions',
    ],
    code: `# Initialize Engineering Workspace\nm31a space init --depth standard\nm31a space status\n\n# Manage skills, hooks, and extensions\nm31a skills\nm31a hooks\nm31a extensions`,
  },
  {
    id: 'mcp',
    name: 'MCP, ACP, LSP & Hub',
    package: '@m31a/core',
    install: 'm31a --acp',
    href: `${siteConfig.links.docs}docs/guides/mcp`,
    highlights: [
      'MCP servers expose external tools, resources, and prompts',
      'ACP mode (--acp) advertises multi-provider auth for editor clients',
      'Native LSP client connects to installed language servers',
      'Local background hub and recurring schedules via m31a hub / schedule',
    ],
    code: `# Configure Model Context Protocol servers\nm31a mcp\n\n# Run the local background hub & schedules\nm31a hub\nm31a schedule\n\n# Start Agent Client Protocol stdio bridge\nm31a --acp`,
  },
  {
    id: 'remote',
    name: 'Providers & Telegram Remote',
    package: 'm31a remote',
    install: 'm31a models list',
    href: siteConfig.links.telegramGuide,
    highlights: [
      'Switch NIM, Groq, OpenRouter, TokenRouter, OrcaRouter & Cloudflare AI',
      'Configure independent embedding providers via M31A_EMBEDDING_*',
      'Telegram Serverless or Self-Hosted Cloud Relay backends',
      '256-bit gateway secret with inline Telegram approvals',
    ],
    code: `# Discover models across all configured providers\nm31a models list\nm31a models providers\n\n# Pair and connect Telegram Remote Assistant\nm31a remote setup\nm31a remote connect`,
  },
];

const CLI_SUBCOMMANDS = [
  { cmd: 'm31a space', desc: 'Discover, initialize, verify consistency & check stale workspace state' },
  { cmd: 'm31a mcp', desc: 'Add, remove, enable, disable, and list MCP servers' },
  { cmd: 'm31a skills', desc: 'List and manage reusable SKILL.md Agent Skills' },
  { cmd: 'm31a hooks', desc: 'Migrate and manage JSON lifecycle hooks' },
  { cmd: 'm31a extensions', desc: 'Install and manage bundled M31A extensions' },
  { cmd: 'm31a models', desc: 'List models across NIM, Groq, OpenRouter, TokenRouter, OrcaRouter & Cloudflare' },
  { cmd: 'm31a remote', desc: 'Guided Telegram setup, pairing, and gateway daemon' },
  { cmd: 'm31a hub', desc: 'Manage the local background hub daemon' },
  { cmd: 'm31a schedule', desc: 'Create, list, trigger, and delete scheduled runs' },
  { cmd: 'm31a connect', desc: 'Manage chat connector integrations' },
];

export default function IntegrationsSection() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="extend" className="w-full border-b border-border bg-background-soft">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="08"
          label="extension points / interfaces"
          title="Extend the agent, not the loop"
          description="Connect MCP servers, SKILL.md workflows, JSON hooks, 7 model providers, native LSP, ACP editors, and Telegram remote steering through narrow interfaces."
        />

        <Reveal className="mt-8 md:mt-10">
          <div className="ticked grid grid-cols-1 overflow-hidden rounded-large border border-border bg-surface lg:grid-cols-12">
            <div className="space-y-6 border-b border-border p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-8">
              <div className="space-y-1.5">
                {TABS.map((tab, index) => {
                  const isActive = activeTab.id === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-center justify-between gap-3 rounded border px-3.5 py-3 text-left transition-colors ${
                        isActive
                          ? 'border-border-strong bg-surface-muted/70 text-foreground'
                          : 'border-transparent text-foreground-muted hover:bg-surface-muted/40 hover:text-foreground'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isActive ? 'text-accent' : 'text-foreground-subtle'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium">{tab.name}</span>
                          <span className="mt-0.5 block truncate font-mono text-[10px] text-foreground-subtle">
                            {tab.package}
                          </span>
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 shrink-0 transition-all ${
                          isActive
                            ? 'translate-x-0 text-accent opacity-100'
                            : '-translate-x-1 text-foreground-subtle opacity-0 group-hover:opacity-100'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 border-t border-border pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-foreground-subtle">
                    active interface
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeTab.install)}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] text-foreground-muted transition-colors hover:text-accent"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.5} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    )}
                    <span>{activeTab.install}</span>
                  </button>
                </div>

                <ul className="space-y-2.5">
                  {activeTab.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[13px] text-foreground">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={activeTab.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 pt-1 text-[13px] font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  Read {activeTab.name} guide
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-center bg-background-dark p-5 text-foreground sm:p-7 lg:col-span-7 lg:p-8">
              <div className="overflow-hidden rounded border border-border-dark bg-surface-muted">
                <div className="flex items-center justify-between gap-2 border-b border-border-dark bg-[rgb(var(--surface-dark))] px-4 py-2.5 font-mono text-[10px] text-foreground-subtle">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="eb-tri" aria-hidden="true">
                      <span className="eb-dot eb-dot--green" />
                      <span className="eb-dot eb-dot--yellow" />
                      <span className="eb-dot eb-dot--cyan" />
                    </span>
                    <span className="ml-1 truncate text-foreground-muted">example.sh</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeTab.code)}
                    className="inline-flex shrink-0 items-center gap-1.5 text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-signal" strokeWidth={1.5} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    )}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="overflow-x-auto whitespace-pre p-4 font-mono text-[11px] leading-relaxed text-foreground sm:p-5 sm:text-xs">
                  <code>{activeTab.code}</code>
                </pre>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-dark px-4 py-2.5 font-mono text-[10px] text-foreground-subtle">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    {activeTab.package}
                  </span>
                  <span>narrow interface · local execution</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3">
            <span className="font-mono text-[10px] text-foreground-subtle">
              cli subcommands / surface area
            </span>
            <span className="font-mono text-[10px] tabular-nums text-foreground-subtle">
              {String(CLI_SUBCOMMANDS.length).padStart(2, '0')} commands
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {CLI_SUBCOMMANDS.map((item) => (
              <div
                key={item.cmd}
                className="group flex items-baseline gap-3 border-b border-border px-0 py-3 text-xs sm:[&:nth-child(odd)]:pr-6 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-6"
              >
                <code className="w-32 shrink-0 font-mono font-medium text-accent transition-colors group-hover:text-accent-hover">
                  {item.cmd}
                </code>
                <span className="min-w-0 text-[11px] leading-relaxed text-foreground-muted">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
