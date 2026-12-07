'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
} from 'lucide-react';
import Section from '@/components/ui/Section';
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
    code: `# Manage installed agent skills
m31a skills

# Inspect and configure lifecycle hooks
m31a hooks

# Manage bundled extensions
m31a extensions

# In-session commands
/skills   /hooks   /extensions`,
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
    code: `# Configure Model Context Protocol servers
m31a mcp

# Run the local background hub & schedules
m31a hub
m31a schedule

# Start Agent Client Protocol stdio bridge
m31a --acp`,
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
    code: `# Inspect providers and switch models
m31a models providers
m31a models list --all

# Pair and connect Telegram Remote Assistant
m31a remote setup
m31a remote connect`,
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
    <Section id="extend" spacing="default" background="soft">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-accent mb-3">
          07 · Extension Points
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Extend the agent, not the loop
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Connect MCP servers, SKILL.md workflows, JSON hooks, multi-provider adapters, ACP editors, and Telegram remote steering through narrow interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-8">
        <div className="lg:col-span-5 min-w-0 space-y-4">
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-1 p-1 bg-surface rounded-[10px] border border-border">
            {TABS.map((tab) => {
              const isActive = activeTab.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={isActive}
                  className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-[6px] transition-colors text-center ${
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground-muted hover:text-foreground'
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="card p-5 md:p-6 bg-surface border border-border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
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

            <ul className="space-y-2.5 pt-3 border-t border-border">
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

        <div className="lg:col-span-7 min-w-0">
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
            <pre className="p-4 md:p-5 text-xs font-mono text-[#edf3f8] leading-relaxed overflow-x-auto whitespace-pre">
              <code>{activeTab.code}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* CLI Subcommand Reference Strip */}
      <div className="card p-5 md:p-6 bg-surface border border-border">
        <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-border">
          <span className="text-sm font-medium text-foreground">
            CLI subcommands
          </span>
          <span className="text-xs font-mono text-foreground-subtle tabular-nums">
            9 subcommands
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-xs">
          {CLI_SUBCOMMANDS.map((item) => (
            <div key={item.cmd} className="flex items-baseline gap-3">
              <code className="font-mono text-accent font-medium shrink-0 w-32">{item.cmd}</code>
              <span className="text-foreground-muted">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
