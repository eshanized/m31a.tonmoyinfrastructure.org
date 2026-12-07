'use client';

import { useState } from 'react';
import {
  FileCode2,
  Send,
  Package,
  Layers,
  ArrowRight,
  Globe,
  History,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

const PROVIDERS = [
  {
    id: 'nim',
    name: 'NVIDIA NIM',
    role: 'Default provider',
    env: 'NVIDIA_API_KEY="nvapi-..."',
    models: 'Nemotron 3 Ultra 550B, DeepSeek, Llama, Qwen',
    note: 'OpenAI-compatible endpoint with configurable thinking effort and live model search via /model.',
  },
  {
    id: 'groq',
    name: 'Groq',
    role: 'High-speed inference',
    env: 'GROQ_API_KEY="gsk_..."',
    models: 'Llama, Qwen & fast tool-calling endpoints',
    note: 'Switch into Groq mid-session without restarting via /model or /auth.',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    role: 'Multi-model routing',
    env: 'OPENROUTER_API_KEY="sk-or-..."',
    models: 'Unified catalog across frontier & open weights',
    note: 'Browse favorites and provider-grouped models interactively inside the Ink TUI.',
  },
  {
    id: 'tokenrouter',
    name: 'TokenRouter',
    role: 'Built-in in v0.2.4',
    env: 'TOKENROUTER_API_KEY="tr-..."\nTOKENROUTER_MODEL="z-ai/glm-5.2"',
    models: 'z-ai/glm-5.2 and custom base URL routing',
    note: 'Added in M31A v0.2.4 alongside default thinking display and host login PATH discovery.',
  },
];

export default function FeatureShowcase() {
  const [activeProvider, setActiveProvider] = useState(PROVIDERS[0]);

  return (
    <Section id="features" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-accent mb-3">
          04 · Core Engines
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Built for real codebases
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Multi-provider inference, source-backed web retrieval, History V2 SQLite checkpoints, and repository <code className="text-xs font-mono text-foreground">M31A.md</code> conventions work identically across the TUI, headless CI, and Telegram remote control.
        </p>
      </div>

      {/* Top asymmetric split: Provider & Web Retrieval (7) + History V2 & M31A.md (5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <Card variant="default" className="lg:col-span-7 p-6 md:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="accent" size="sm">
                @m31a/core · providers &amp; web
              </Badge>
              <span className="text-xs font-mono text-foreground-subtle">
                Switch mid-session via /model
              </span>
            </div>

            <h3 className="text-xl font-display font-medium text-foreground">
              Four built-in providers plus Exa &amp; Lightpanda web retrieval
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PROVIDERS.map((p) => {
                const isSelected = activeProvider.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveProvider(p)}
                    aria-pressed={isSelected}
                    className={`px-3 py-2.5 rounded-[8px] border text-left transition-colors ${
                      isSelected
                        ? 'bg-accent-subtle border-accent text-foreground'
                        : 'bg-surface-muted border-border hover:border-border-strong text-foreground-muted'
                    }`}
                  >
                    <div className="text-xs font-medium text-foreground">{p.name}</div>
                    <div className="text-[11px] font-mono text-foreground-subtle mt-0.5 truncate">
                      {p.role}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-[8px] bg-[#06090e] border border-[#1e2938] text-xs font-mono space-y-2">
              <div className="flex items-center justify-between text-[#99a9bd]">
                <span>{activeProvider.models}</span>
                <span className="text-[#2dd4bf]">m31a models providers</span>
              </div>
              <pre className="text-[#edf3f8] overflow-x-auto whitespace-pre">
                <code>{activeProvider.env}</code>
              </pre>
              <p className="text-[#99a9bd] font-sans text-xs pt-1 border-t border-[#1e2938]">
                {activeProvider.note}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-[8px] bg-surface-muted border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Globe className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="text-xs leading-relaxed">
                <span className="font-medium text-foreground block">
                  Protected web search &amp; Lightpanda JS rendering
                </span>
                <span className="text-foreground-muted">
                  Exa <code className="font-mono">web_search</code> + optional Lightpanda <code className="font-mono">web_fetch</code> with <code className="font-mono">--block-private-networks</code>, <code className="font-mono">--obey-robots</code>, and telemetry disabled.
                </span>
              </div>
            </div>
            <a
              href={`${siteConfig.links.docs}docs/getting-started/authentication`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Auth guide
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </Card>

        {/* Right: History V2 & M31A.md */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card variant="default" className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="default" size="sm" icon={History}>
                  @m31a/core · History V2
                </Badge>
                <span className="text-xs font-mono text-foreground-subtle">SQLite FTS</span>
              </div>

              <h3 className="text-lg font-display font-medium text-foreground">
                Branch-aware sessions and checkpoints
              </h3>

              <p className="text-sm text-foreground-muted leading-relaxed">
                History V2 stores conversation branches in SQLite with full-text search, automatic context compression, and non-destructive rewind when direction changes.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs font-mono">
                <div className="p-3 rounded-[8px] bg-surface-muted border border-border">
                  <div className="text-foreground font-medium">/resume</div>
                  <div className="text-foreground-subtle font-sans mt-0.5">SQLite session browser</div>
                </div>
                <div className="p-3 rounded-[8px] bg-surface-muted border border-border">
                  <div className="text-foreground font-medium">/rewind</div>
                  <div className="text-foreground-subtle font-sans mt-0.5">Branch from any turn</div>
                </div>
              </div>
            </div>

            <a
              href={`${siteConfig.links.docs}docs/concepts/context-lifecycle`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Context lifecycle guide
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </Card>

          <Card variant="terminal" className="p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#99a9bd]">
              <span className="text-[#edf3f8]">M31A.md</span>
              <span className="text-[#2dd4bf]">Project context</span>
            </div>
            <pre className="text-xs font-mono text-[#99a9bd] leading-relaxed overflow-x-auto whitespace-pre">
              <code>{`# Project context\n- Use npm workspaces; keep dist/ untouched.\n- Run npm run preflight before completion.`}</code>
            </pre>
          </Card>
        </div>
      </div>

      {/* Compact 4-item capability strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="default" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <Layers className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-mono text-foreground-subtle">@m31a/core</span>
          </div>
          <h4 className="font-medium text-foreground mb-1">MCP Servers</h4>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Connect external tools, resources, and prompts through the Model Context Protocol.
          </p>
        </Card>

        <Card variant="default" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <FileCode2 className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-mono text-foreground-subtle">@m31a/core</span>
          </div>
          <h4 className="font-medium text-foreground mb-1">Skills &amp; Hooks</h4>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Group active SKILL.md workflows in the UI and automate lifecycle events with JSON hooks.
          </p>
        </Card>

        <Card variant="default" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <Send className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-mono text-foreground-subtle">m31a remote</span>
          </div>
          <h4 className="font-medium text-foreground mb-1">Telegram Remote</h4>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Approve edits and inspect sessions from Telegram via serverless or self-hosted relay.
          </p>
        </Card>

        <Card variant="default" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-mono text-foreground-subtle">SEA Native</span>
          </div>
          <h4 className="font-medium text-foreground mb-1">OS Installers</h4>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Native .pkg, .dmg, .deb, .rpm, Arch, and .exe packages with embedded ripgrep.
          </p>
        </Card>
      </div>
    </Section>
  );
}
