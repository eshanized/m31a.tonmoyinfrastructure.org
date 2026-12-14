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
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import Tilt from '@/components/fx/Tilt';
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
    <section id="features" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="05"
          label="core engines / runtime"
          title="Built for real codebases"
          description="Switch between four built-in inference providers mid-session via /model, load repository conventions from M31A.md, and checkpoint every turn in SQLite."
          action={
            <a
              href={`${siteConfig.links.docs}docs/getting-started/authentication`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent transition-colors hover:text-accent-hover"
            >
              read provider &amp; auth guide
              <ArrowRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
            </a>
          }
        />

        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-large border border-border lg:mt-10 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-6">
            <Tilt max={1.4} scale={1.002} className="h-full">
              <div className="flex h-full flex-col justify-between gap-7 bg-[#141b1e] p-5 text-[#dadada] sm:p-7 lg:border-r lg:border-[#333e42] lg:p-9">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 border-b border-[#333e42] pb-2.5 font-mono text-[10px] text-[#8b9799]">
                    <span className="inline-flex items-center gap-2 text-[#b3b9b8]">
                      <span className="h-1 w-1 rounded-full bg-[#e57474]" aria-hidden="true" />
                      provider uplink
                    </span>
                    <span className="tabular-nums">4 adapters · runtime switch</span>
                  </div>

                  <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-[#333e42] bg-[#333e42] sm:grid-cols-4">
                    {PROVIDERS.map((p) => {
                      const isSelected = activeProvider.id === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveProvider(p)}
                          aria-pressed={isSelected}
                          className={`group px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'bg-[#2e2022] text-[#dadada]'
                              : 'bg-[#232a2d] text-[#b3b9b8] hover:bg-[#323c40] hover:text-[#dadada]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium">{p.name}</span>
                            <span
                              aria-hidden="true"
                              className={`h-1 w-1 rounded-full ${
                                isSelected ? 'bg-[#e57474]' : 'bg-[#475458]'
                              }`}
                            />
                          </div>
                          <div
                            className={`mt-0.5 truncate font-mono text-[10px] ${
                              isSelected ? 'text-[#e57474]' : 'text-[#8b9799]'
                            }`}
                          >
                            {p.role}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5 rounded border border-[#333e42] bg-[#232a2d] p-4 font-mono text-[11px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[#8b9799]">
                      <span className="truncate text-[#b3b9b8]">{activeProvider.models}</span>
                      <span className="shrink-0 text-[#e57474]">m31a models providers</span>
                    </div>
                    <pre className="overflow-x-auto whitespace-pre border-t border-[#333e42] pt-2.5 text-[#dadada]">
                      <code>{activeProvider.env}</code>
                    </pre>
                    <p className="border-t border-[#333e42] pt-2.5 font-sans text-xs leading-relaxed text-[#b3b9b8]">
                      {activeProvider.note}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 rounded border border-[#333e42] bg-[#1b2326] p-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="text-[#dadada]">M31A.md</span>
                    <span className="text-[#e57474]">workspace instructions</span>
                  </div>
                  <pre className="overflow-x-auto whitespace-pre font-mono text-[11px] leading-relaxed text-[#b3b9b8]">
                    <code>{`# Project context\n- Use npm workspaces; keep dist/ untouched.\n- Run npm run preflight before completion.`}</code>
                  </pre>
                </div>
              </div>
            </Tilt>
          </Reveal>

          <Reveal delay={80} className="min-w-0 lg:col-span-6">
            <div className="flex h-full flex-col justify-between bg-surface">
              <div className="divide-y divide-border">
                {CORE_SPECS.map((spec, index) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.tag}
                      className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-surface-muted/50 sm:px-7 md:px-9"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[10px] tabular-nums text-foreground-subtle">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-border text-accent transition-colors group-hover:border-accent/40">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-medium text-foreground">{spec.title}</h3>
                          <span className="font-mono text-[10px] text-accent">{spec.tag}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-foreground-muted">
                          {spec.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background-soft px-5 py-4 sm:px-7 md:px-9">
                <span className="font-mono text-[10px] text-foreground-subtle">
                  4 built-in inference providers + Exa + Lightpanda
                </span>
                <a
                  href={`${siteConfig.links.docs}docs/getting-started/authentication`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  Read provider &amp; auth guide
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
