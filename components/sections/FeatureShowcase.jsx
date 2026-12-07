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
import { siteConfig } from '@/lib/site-config';

const PROVIDERS = [
  {
    id: 'nim',
    name: 'NVIDIA NIM',
    role: 'Default provider',
    env: 'export NVIDIA_API_KEY="nvapi-..."\nm31a -m nvidia/nemotron-3-ultra-550b-a55b',
    models: 'Nemotron 3 Ultra 550B, DeepSeek, Llama, Qwen',
    note: 'OpenAI-compatible endpoint with configurable thinking effort and live model search via /model.',
  },
  {
    id: 'groq',
    name: 'Groq',
    role: 'High-speed inference',
    env: 'export GROQ_API_KEY="gsk_..."\nm31a models list --all',
    models: 'Llama, Qwen & fast tool-calling endpoints',
    note: 'Switch into Groq mid-session without restarting via /model or /auth.',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    role: 'Multi-model routing',
    env: 'export OPENROUTER_API_KEY="sk-or-..."\nm31a models providers',
    models: 'Unified catalog across frontier & open weights',
    note: 'Browse favorites and provider-grouped models interactively inside the Ink TUI.',
  },
  {
    id: 'tokenrouter',
    name: 'TokenRouter',
    role: 'Built-in in v0.2.4',
    env: 'export TOKENROUTER_API_KEY="tr-..."\nexport TOKENROUTER_MODEL="z-ai/glm-5.2"',
    models: 'z-ai/glm-5.2 and custom base URL routing',
    note: 'Added in M31A v0.2.4 alongside default thinking display and host login PATH discovery.',
  },
];

const CORE_SPECS = [
  { icon: History, tag: 'History V2', title: 'Branch-aware SQLite sessions', desc: 'Browse via /resume, non-destructive conversation branching with /rewind, and SQLite FTS search.' },
  { icon: Globe, tag: 'Exa + Lightpanda', title: 'Protected web search & JS fetch', desc: 'Source-backed search via EXA_API_KEY plus Lightpanda rendering with --block-private-networks and --obey-robots.' },
  { icon: Layers, tag: 'MCP Servers', title: 'Model Context Protocol', desc: 'Expose external tools, resources, and prompts with server-prefixed origin labels.' },
  { icon: FileCode2, tag: 'Skills & Hooks', title: 'SKILL.md & JSON lifecycle hooks', desc: 'Grouped skill activations in the UI and JSON-in/JSON-out lifecycle automation.' },
  { icon: Send, tag: 'm31a remote', title: 'Telegram Remote Assistant', desc: 'Steer local runs from Telegram over tgcloud or self-hosted relay while keys stay local.' },
  { icon: Package, tag: 'SEA Native', title: 'OS-native installers & ripgrep', desc: 'Standalone .pkg, .dmg, .deb, .rpm, Arch, and .exe packages requiring zero Node.js.' },
];

export default function FeatureShowcase() {
  const [activeProvider, setActiveProvider] = useState(PROVIDERS[0]);

  return (
    <section id="features" className="w-full bg-background border-b border-border">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Full-bleed Dark Interactive Provider & M31A.md Console */}
        <div className="lg:col-span-6 bg-[#06090e] text-[#edf3f8] p-6 sm:p-10 lg:p-12 lg:border-r border-[#1e2938] flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-mono text-[#8ccf7e] mb-3">
                04 · Core Engines
              </p>
              <h2 className="font-display font-medium text-[#edf3f8] text-balance mb-3">
                Built for real codebases
              </h2>
              <p className="text-sm sm:text-base text-[#99a9bd] leading-relaxed">
                Switch between four built-in inference providers mid-session via <code className="font-mono text-[#edf3f8]">/model</code>, load repository conventions from <code className="font-mono text-[#edf3f8]">M31A.md</code>, and checkpoint every turn in SQLite.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PROVIDERS.map((p) => {
                const isSelected = activeProvider.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveProvider(p)}
                    aria-pressed={isSelected}
                    className={`px-3 py-2.5 rounded-[6px] border text-left transition-colors ${
                      isSelected
                        ? 'bg-[#142616] border-[#8ccf7e] text-[#edf3f8]'
                        : 'bg-[#0d131d] border-[#1e2938] hover:border-[#304056] text-[#99a9bd]'
                    }`}
                  >
                    <div className="text-xs font-medium text-[#edf3f8]">{p.name}</div>
                    <div className="text-[11px] font-mono text-[#8ccf7e] mt-0.5 truncate">
                      {p.role}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-[8px] bg-[#0d131d] border border-[#1e2938] text-xs font-mono space-y-2.5">
              <div className="flex items-center justify-between text-[#99a9bd]">
                <span>{activeProvider.models}</span>
                <span className="text-[#8ccf7e]">m31a models providers</span>
              </div>
              <pre className="text-[#edf3f8] overflow-x-auto whitespace-pre pt-2 border-t border-[#1e2938]">
                <code>{activeProvider.env}</code>
              </pre>
              <p className="text-[#99a9bd] font-sans text-xs pt-2 border-t border-[#1e2938]">
                {activeProvider.note}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-[8px] bg-[#0a0f17] border border-[#1e2938] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#edf3f8]">M31A.md</span>
              <span className="text-[#8ccf7e]">Workspace instructions</span>
            </div>
            <pre className="text-xs font-mono text-[#99a9bd] leading-relaxed overflow-x-auto whitespace-pre">
              <code>{`# Project context\n- Use npm workspaces; keep dist/ untouched.\n- Run npm run preflight before completion.`}</code>
            </pre>
          </div>
        </div>

        {/* Right: Exposed Hairline Specification Ledger */}
        <div className="lg:col-span-6 bg-background flex flex-col justify-between">
          <div className="divide-y divide-border">
            {CORE_SPECS.map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.tag} className="p-6 sm:px-10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-[6px] bg-accent-subtle border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium text-foreground">{spec.title}</h3>
                      <span className="text-xs font-mono text-accent">{spec.tag}</span>
                    </div>
                    <p className="text-sm text-foreground-muted leading-relaxed mt-1">
                      {spec.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 sm:px-10 border-t border-border bg-background-soft flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-foreground-subtle">
              4 built-in inference providers + Exa + Lightpanda
            </span>
            <a
              href={`${siteConfig.links.docs}docs/getting-started/authentication`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read provider &amp; auth guide
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
