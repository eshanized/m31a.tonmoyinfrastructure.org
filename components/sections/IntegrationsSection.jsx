'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

const TABS = [
  {
    id: 'extensions',
    name: 'Skills, Hooks & Extensions',
    package: '@m31a/cli',
    install: 'npm install -g m31a',
    href: `${siteConfig.links.docs}docs/concepts/extension-model`,
    highlights: [
      'SKILL.md skills activate on demand',
      'JSON-in/JSON-out hooks on lifecycle events',
      'Extensions bundle commands, skills, MCP, and policies',
      'Manage everything from the CLI',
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
    name: 'MCP, ACP & Services',
    package: '@m31a/core',
    install: 'npm install -g m31a',
    href: `${siteConfig.links.docs}docs/guides/mcp`,
    highlights: [
      'MCP servers expose tools, resources, and prompts',
      'ACP mode for editor and client integrations',
      'Local hub for background and scheduled runs',
      'Chat connectors bridge external conversations',
    ],
    code: `# Configure Model Context Protocol servers
m31a mcp

# Run the local background hub
m31a hub

# Create and list scheduled runs
m31a schedule

# Manage chat connectors and ACP mode
m31a connect
m31a --acp`,
  },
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
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Extension Points
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Extend the agent, not the loop.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          MCP servers, skills, hooks, extensions, ACP, and a background hub plug into the same core runtime through narrow interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6 animate-entrance stagger-2">
          <div className="flex items-center gap-1.5 p-1 bg-surface rounded-lg border border-border">
            {TABS.map((tab) => {
              const isActive = activeTab.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-foreground text-background font-semibold'
                      : 'text-foreground-muted hover:text-foreground'
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="card p-6 bg-surface border border-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono font-medium text-accent">
                Package: {activeTab.package}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(activeTab.install)}
                className="text-sm text-foreground-subtle hover:text-foreground inline-flex items-center gap-1.5 font-mono"
              >
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                <span>{activeTab.install}</span>
              </button>
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-border">
              {activeTab.highlights.map((item, i) => (
                <li
                  key={i}
                  className="text-sm text-foreground flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={activeTab.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
              >
                View full {activeTab.name} guide
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="card p-5 bg-surface-muted border border-border space-y-3">
            <span className="text-sm font-medium text-foreground block">
              Extension Seams
            </span>
            <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-xs text-foreground-muted">
              <div className="p-2 rounded bg-surface border border-border text-center text-foreground">
                MCP
              </div>
              <div className="p-2 rounded bg-surface border border-border text-center text-foreground">
                Skills
              </div>
              <div className="p-2 rounded bg-surface border border-border text-center text-foreground">
                ACP
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 animate-entrance stagger-3">
          <div className="terminal-window overflow-hidden">
            <div className="terminal-titlebar">
              <div className="flex items-center gap-2">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="text-[10px] text-gray-500 ml-1">example.sh</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(activeTab.code)}
                className="hover:text-gray-200 transition-colors inline-flex items-center gap-1 text-[10px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-4 md:p-5 text-xs font-mono text-gray-200 leading-relaxed overflow-x-auto whitespace-pre">
              <code>{activeTab.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </Section>
  );
}