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
  FolderKanban,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import { siteConfig } from '@/lib/site-config';

const PROVIDERS = [
  {
    id: 'nim',
    name: 'NVIDIA NIM',
    role: 'Default provider',
    env: 'export NVIDIA_API_KEY="nvapi-..."\nm31a --model nvidia/nemotron-3-ultra-550b-a55b',
    models: 'Nemotron 3 Ultra 550B, DeepSeek, Llama, Qwen',
    note: 'Default OpenAI-compatible endpoint with configurable thinking effort, independent embedding support, and live model search via /model.',
  },
  {
    id: 'groq',
    name: 'Groq',
    role: 'Fast inference',
    env: 'export GROQ_API_KEY="gsk_..."\nm31a --provider groq',
    models: 'Llama, Qwen & fast tool-calling endpoints',
    note: 'Provider-aware model resolution keeps Groq model identities clean without inheriting NIM parameters.',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    role: 'Quota & routing',
    env: 'export OPENROUTER_API_KEY="sk-or-..."\nm31a --provider openrouter',
    models: 'Unified catalog with live daily quota & RPM telemetry',
    note: 'Displays live OpenRouter daily free-model quota and observed RPM directly in the M31A sidebar.',
  },
  {
    id: 'tokenrouter',
    name: 'TokenRouter',
    role: 'Built-in router',
    env: 'export TOKENROUTER_API_KEY="tr-..."\nexport TOKENROUTER_MODEL="z-ai/glm-5.2"',
    models: 'z-ai/glm-5.2 and custom base URL routing',
    note: 'First-class built-in provider switchable mid-session via /model or /auth.',
  },
  {
    id: 'orcarouter',
    name: 'OrcaRouter',
    role: 'Built-in router',
    env: 'export ORCAROUTER_API_KEY="orca-..."\nm31a models list --all',
    models: 'Unified multi-model gateway via OrcaRouter',
    note: 'Integrated into M31A multi-provider discovery and ACP authentication.',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare AI',
    role: 'Workers AI',
    env: 'export CLOUDFLARE_API_TOKEN="cf-..."\nexport CLOUDFLARE_ACCOUNT_ID="..."\nm31a --provider cloudflare-workers-ai',
    models: 'Cloudflare Workers AI models by account ID',
    note: 'First-class provider using API token and Account ID, plus custom OpenAI-compatible M31A_PROVIDER_* endpoints.',
  },
];

const CORE_SPECS = [
  { icon: FolderKanban, tag: 'Workspace', title: 'Engineering Workspace (.m31a/.space/)', desc: 'Charters, specs, ADRs, tasks, validation fingerprints, and staleness detection tracked beside code.' },
  { icon: History, tag: 'History V2', title: 'Branching sessions & OpenCode import', desc: 'Resume with /resume, rewind with /rewind, or continue OpenCode sessions cleanly via /opencode.' },
  { icon: Globe, tag: 'LSP + Web', title: 'Native LSP, Browser Agent & Lightpanda', desc: 'Diagnostics, definitions, and call hierarchies via lsp; Chrome DevTools automation and Lightpanda web_fetch.' },
  { icon: Layers, tag: 'MCP & Skills', title: 'MCP servers, SKILL.md & JSON hooks', desc: 'Connect MCP tools, grouped Agent Skills, lifecycle hooks, and specialist or worktree agent teams.' },
  { icon: Send, tag: 'm31a remote', title: 'Telegram Remote, Hub & Scheduler', desc: 'Steer local runs from Telegram or schedule recurring background tasks with m31a hub & m31a schedule.' },
  { icon: Package, tag: 'Distribution', title: 'MSI, Chocolatey, SEA & Cascadia Mono NF', desc: 'Standalone .msi, .exe, .dmg, .pkg, .deb, .rpm, Arch, and choco install m31a with bundled Cascadia Mono NF.' },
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
          description="Switch across built-in inference providers and custom OpenAI-compatible endpoints mid-session via /model, configure independent embeddings, and track specs and checkpoints locally."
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
            <div className="flex h-full flex-col justify-between gap-7 bg-[#121719] p-5 text-[#e1e6e5] sm:p-7 lg:border-r lg:border-[#2d383c] lg:p-9">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-[#2d383c] pb-2.5 font-mono text-[10px] text-[#7f8d90]">
                  <span className="inline-flex items-center gap-2 text-[#aeb8b7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8ccf7e]" aria-hidden="true" />
                    provider uplink
                  </span>
                  <span className="tabular-nums">6 built-in + custom · runtime switch</span>
                </div>

                <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-[#2d383c] bg-[#2d383c] sm:grid-cols-3">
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
                            ? 'bg-[#1c2d21] text-[#e1e6e5]'
                            : 'bg-[#1e2629] text-[#aeb8b7] hover:bg-[#263034] hover:text-[#e1e6e5]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium">{p.name}</span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected ? 'bg-[#8ccf7e]' : 'bg-[#415056]'
                            }`}
                          />
                        </div>
                        <div
                          className={`mt-0.5 truncate font-mono text-[10px] ${
                            isSelected ? 'text-[#8ccf7e]' : 'text-[#7f8d90]'
                          }`}
                        >
                          {p.role}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5 rounded border border-[#2d383c] bg-[#1e2629] p-4 font-mono text-[11px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#7f8d90]">
                    <span className="truncate text-[#aeb8b7]">{activeProvider.models}</span>
                    <span className="shrink-0 text-[#8ccf7e]">m31a models list</span>
                  </div>
                  <pre className="overflow-x-auto whitespace-pre border-t border-[#2d383c] pt-2.5 text-[#e1e6e5]">
                    <code>{activeProvider.env}</code>
                  </pre>
                  <p className="border-t border-[#2d383c] pt-2.5 font-sans text-xs leading-relaxed text-[#aeb8b7]">
                    {activeProvider.note}
                  </p>
                </div>
              </div>

              <div className="space-y-2 rounded border border-[#2d383c] bg-[#181f22] p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="text-[#e1e6e5]">M31A.md &amp; .m31a/.space/</span>
                  <span className="text-[#8ccf7e]">workspace instructions</span>
                </div>
                <pre className="overflow-x-auto whitespace-pre font-mono text-[11px] leading-relaxed text-[#aeb8b7]">
                  <code>{`# Project context\n- Use npm workspaces; keep dist/ untouched.\n- Run npm run preflight before completion.`}</code>
                </pre>
              </div>
            </div>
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
                  6 built-in providers + custom OpenAI endpoints + independent embeddings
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
