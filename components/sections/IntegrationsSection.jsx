'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const TABS = [
  {
    id: 'extensions',
    name: 'Skills, Hooks & Extensions',
    package: '@m31a/cli',
    install: 'npx m31a',
    href: `${siteConfig.links.docs}docs/concepts/extension-model`,
    highlights: [
      'SKILL.md skills activate on demand and group in the activity UI',
      'JSON-in/JSON-out hooks on lifecycle events',
      'Extensions bundle commands, skills, MCP, and policies',
      'Manage everything from m31a skills, hooks, and extensions',
    ],
    code: `# Manage installed agent skills\nm31a skills\n\n# Inspect and configure lifecycle hooks\nm31a hooks\n\n# Manage bundled extensions\nm31a extensions\n\n# In-session commands\n/skills   /hooks   /extensions`,
  },
  {
    id: 'mcp',
    name: 'MCP, ACP & Hub',
    package: '@m31a/core',
    install: 'npx m31a',
    href: `${siteConfig.links.docs}docs/guides/mcp`,
    highlights: [
      'MCP servers expose external tools, resources, and prompts',
      'ACP mode (--acp) for editor clients and native LSP diagnostics',
      'Local background hub and recurring schedules',
      'Chat connectors and Telegram remote steering',
    ],
    code: `# Configure Model Context Protocol servers\nm31a mcp\n\n# Run the local background hub & schedules\nm31a hub\nm31a schedule\n\n# Start Agent Client Protocol stdio bridge\nm31a --acp`,
  },
  {
    id: 'remote',
    name: 'Providers & Telegram Remote',
    package: 'm31a remote',
    install: 'm31a models providers',
    href: siteConfig.links.telegramGuide,
    highlights: [
      'Switch NVIDIA NIM, Groq, OpenRouter, or TokenRouter at runtime',
      'Browse and search models interactively via /model and /auth',
      'Telegram Serverless or Self-Hosted Cloud Relay backends',
      '256-bit gateway secret with inline Telegram approvals',
    ],
    code: `# Inspect providers and switch models\nm31a models providers\nm31a models list --all\n\n# Pair and connect Telegram Remote Assistant\nm31a remote setup\nm31a remote connect`,
  },
];

const CLI_SUBCOMMANDS = [
  { cmd: 'm31a mcp', desc: 'Add, remove, enable, disable, and list MCP servers' },
  { cmd: 'm31a skills', desc: 'List and manage reusable SKILL.md Agent Skills' },
  { cmd: 'm31a hooks', desc: 'Migrate and manage JSON lifecycle hooks' },
  { cmd: 'm31a extensions', desc: 'Install and manage bundled M31A extensions' },
  { cmd: 'm31a models', desc: 'Inspect providers (NIM, Groq, OpenRouter, TokenRouter)' },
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
    <section id="extend" className="w-full bg-background-soft border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16 border-b border-border flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-accent mb-3">
            07 · Extension Points
          </p>
          <h2 className="font-display font-medium text-foreground text-balance">
            Extend the agent, not the loop
          </h2>
        </div>
        <p className="text-sm sm:text-base text-foreground-muted leading-relaxed text-pretty max-w-xl">
          Connect MCP servers, SKILL.md workflows, JSON hooks, multi-provider adapters, ACP editors, and Telegram remote steering through narrow interfaces.
        </p>
      </div>

      {/* Exposed 12-Col Interactive Split */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        <div className="lg:col-span-5 lg:border-r lg:border-border bg-background p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-1 p-1 bg-surface-muted rounded-[8px] border border-border">
            {TABS.map((tab) => {
              const isActive = activeTab.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={isActive}
                  className={`flex-1 py-2 px-3 text-xs font-medium rounded-[6px] transition-colors text-center ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground-muted hover:text-foreground'
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
              <span className="text-xs font-mono font-medium text-accent">
                {activeTab.package}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(activeTab.install)}
                className="text-xs text-foreground-subtle hover:text-foreground inline-flex items-center gap-1.5 font-mono"
              >
                {copied ? <Check className="w-4 h-4 text-success" strokeWidth={1.5} /> : <Copy className="w-4 h-4" strokeWidth={1.5} />}
                <span>{activeTab.install}</span>
              </button>
            </div>

            <ul className="space-y-2.5">
              {activeTab.highlights.map((item, i) => (
                <li
                  key={i}
                  className="text-sm text-foreground flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href={activeTab.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
              >
                Read {activeTab.name} guide
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#06090e] p-6 sm:p-10 flex flex-col justify-center border-t lg:border-t-0 border-[#1e2938]">
          <div className="terminal-window overflow-hidden">
            <div className="terminal-titlebar">
              <div className="flex items-center gap-2">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="text-xs text-[#6c7d94] ml-1">example.sh</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(activeTab.code)}
                className="text-[#99a9bd] hover:text-[#edf3f8] transition-colors inline-flex items-center gap-1.5 text-xs"
              >
                {copied ? <Check className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.5} /> : <Copy className="w-4 h-4" strokeWidth={1.5} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-5 text-xs font-mono text-[#edf3f8] leading-relaxed overflow-x-auto whitespace-pre">
              <code>{activeTab.code}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Exposed 3-Column CLI Subcommands Ledger */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
        {CLI_SUBCOMMANDS.map((item) => (
          <div key={item.cmd} className="px-6 sm:px-8 py-4 flex items-baseline gap-3 border-b border-border last:border-b-0 text-xs">
            <code className="font-mono text-accent font-medium shrink-0 w-32">{item.cmd}</code>
            <span className="text-foreground-muted">{item.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
