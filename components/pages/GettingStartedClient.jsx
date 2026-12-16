'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Download, CheckCircle2, ArrowRight, Terminal, Globe, KeyRound } from 'lucide-react';
import CodeBlock from '@/components/ui/CodeBlock';

const V251 = 'https://github.com/eshanized/M31A/releases/download/v2.5.1';

const INSTALL_PLATFORMS = [
  {
    id: 'npm',
    label: 'npx / npm',
    runtime: 'Requires Node.js 20+',
    summary: 'Run immediately in any repository with npx or install globally with npm.',
    code: `# Launch without global installation\nnpx m31a\n\n# Or install globally\nnpm install --global m31a`,
    filename: 'install-npm.sh',
    downloads: [],
  },
  {
    id: 'macos',
    label: 'macOS',
    runtime: 'No Node.js required (SEA Native)',
    summary: 'Standalone Apple Silicon and Intel .dmg / .pkg installers embed Node.js SEA, ripgrep, and Cascadia Mono NF.',
    code: `# Verify checksums after download\nshasum -a 256 -c SHA256SUMS.txt --ignore-missing\n\n# Launch inside any project\ncd /path/to/your/project && m31a`,
    filename: 'install-macos.sh',
    downloads: [
      { label: 'Apple Silicon .dmg', url: `${V251}/m31a-v2.5.1-darwin-arm64.dmg` },
      { label: 'Apple Silicon .pkg', url: `${V251}/m31a-v2.5.1-darwin-arm64.pkg` },
      { label: 'Intel x64 .dmg', url: `${V251}/m31a-v2.5.1-darwin-x64.dmg` },
      { label: 'Intel x64 .pkg', url: `${V251}/m31a-v2.5.1-darwin-x64.pkg` },
    ],
  },
  {
    id: 'linux',
    label: 'Linux',
    runtime: 'glibc >= 2.28 (SEA Native)',
    summary: 'Native .deb, .rpm, Arch .pkg.tar.zst, and standalone tarballs for x86_64 and ARM64.',
    code: `# Debian / Ubuntu\nsudo dpkg -i m31a_2.5.1_amd64.deb\n\n# Arch Linux\nsudo pacman -U m31a-2.5.1-x86_64.pkg.tar.zst`,
    filename: 'install-linux.sh',
    downloads: [
      { label: 'x86_64 .deb', url: `${V251}/m31a_2.5.1_amd64.deb` },
      { label: 'x86_64 .rpm', url: `${V251}/m31a-2.5.1.x86_64.rpm` },
      { label: 'Arch .pkg.tar.zst', url: `${V251}/m31a-2.5.1-x86_64.pkg.tar.zst` },
      { label: 'ARM64 .deb', url: `${V251}/m31a_2.5.1_arm64.deb` },
      { label: 'ARM64 .rpm', url: `${V251}/m31a-2.5.1.aarch64.rpm` },
    ],
  },
  {
    id: 'windows',
    label: 'Windows',
    runtime: 'No Node.js required (MSI / Choco / SEA)',
    summary: 'Per-machine .msi installer (adds PATH & ARP entry), Chocolatey package, standalone .exe, and portable .zip.',
    code: `# Install via Chocolatey\nchoco install m31a\n\n# Or run the standalone executable\n.\\m31a-v2.5.1-win32-x64.exe`,
    filename: 'install-windows.ps1',
    downloads: [
      { label: 'Windows x64 .msi', url: `${V251}/m31a-v2.5.1-win32-x64.msi` },
      { label: 'Windows x64 .exe', url: `${V251}/m31a-v2.5.1-win32-x64.exe` },
      { label: 'Windows x64 .zip', url: `${V251}/m31a-v2.5.1-win32-x64.zip` },
      { label: 'SHA256SUMS.txt', url: `${V251}/SHA256SUMS.txt` },
    ],
  },
  {
    id: 'source',
    label: 'Source',
    runtime: 'Node.js 20+ & npm workspaces',
    summary: 'Clone the TypeScript monorepo, install dependencies, and bundle locally.',
    code: `git clone https://github.com/eshanized/M31A.git\ncd M31A\nnpm install && npm run bundle`,
    filename: 'build-source.sh',
    downloads: [
      { label: 'm31a-2.5.1.tgz', url: `${V251}/m31a-2.5.1.tgz` },
      { label: 'bundle.tar.gz', url: `${V251}/m31a-v2.5.1-bundle.tar.gz` },
    ],
  },
];

const PROVIDERS = [
  {
    id: 'nim',
    name: 'NVIDIA NIM',
    badge: 'Default',
    env: `export NVIDIA_API_KEY="nvapi-..."\nm31a -m nvidia/nemotron-3-ultra-550b-a55b`,
    notes: 'Default provider supporting Nemotron, DeepSeek, Llama, and Qwen models with configurable thinking effort.',
  },
  {
    id: 'groq',
    name: 'Groq',
    badge: 'Built-in',
    env: `export GROQ_API_KEY="gsk_..."\nm31a --provider groq`,
    notes: 'Low-latency inference selectable directly in-session via /model or /auth.',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    badge: 'Quota HUD',
    env: `export OPENROUTER_API_KEY="sk-or-..."\nm31a --provider openrouter`,
    notes: 'Unified catalog with live daily free-model quota and observed RPM telemetry in the sidebar.',
  },
  {
    id: 'tokenrouter',
    name: 'TokenRouter',
    badge: 'Built-in',
    env: `export TOKENROUTER_API_KEY="tr-..."\nexport TOKENROUTER_MODEL="z-ai/glm-5.2"`,
    notes: 'First-class built-in provider alongside OrcaRouter and custom OpenAI-compatible endpoints.',
  },
  {
    id: 'orcarouter',
    name: 'OrcaRouter',
    badge: 'Built-in',
    env: `export ORCAROUTER_API_KEY="orca-..."\nm31a models list`,
    notes: 'Built-in gateway discovered across m31a models list and ACP authentication.',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Workers AI',
    badge: 'Built-in',
    env: `export CLOUDFLARE_API_TOKEN="cf-..."\nexport CLOUDFLARE_ACCOUNT_ID="..."\nm31a --provider cloudflare-workers-ai`,
    notes: 'Uses both API token and Account ID, plus optional independent embedding settings via M31A_EMBEDDING_*.',
  },
];

export default function GettingStartedClient() {
  const [platform, setPlatform] = useState(INSTALL_PLATFORMS[0]);
  const [provider, setProvider] = useState(PROVIDERS[0]);

  return (
    <div className="space-y-10">
      {/* Exposed 12-Col Setup Wizard */}
      <div className="ticked border border-border rounded-large overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Controls */}
        <div className="lg:col-span-5 lg:border-r lg:border-border divide-y divide-border bg-background">
          {/* Step 01 Selector */}
          <div className="relative overflow-hidden p-6 space-y-4">
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[6rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">01</span>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-accent">Step 01 · Choose install</span>
              <span className="text-xs font-mono text-foreground-subtle">{platform.runtime}</span>
            </div>
            <h2 className="text-lg font-display font-medium text-foreground">Platform &amp; distribution</h2>
            <div className="flex flex-wrap gap-1.5">
              {INSTALL_PLATFORMS.map((p) => {
                const isSelected = p.id === platform.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlatform(p)}
                    aria-pressed={isSelected}
                    className={`px-3 py-1.5 rounded-[6px] text-xs font-medium border transition-colors ${
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-surface border-border text-foreground-muted hover:text-foreground'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">{platform.summary}</p>
          </div>

          {/* Step 02 Selector */}
          <div className="relative overflow-hidden p-6 space-y-4">
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[6rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">02</span>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-accent">Step 02 · Authenticate</span>
              <KeyRound className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h2 className="text-lg font-display font-medium text-foreground">Select model provider</h2>
            <div className="grid grid-cols-2 gap-2">
              {PROVIDERS.map((pr) => {
                const isSelected = pr.id === provider.id;
                return (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => setProvider(pr)}
                    aria-pressed={isSelected}
                    className={`p-3 rounded-[8px] border text-left transition-colors ${
                      isSelected
                        ? 'bg-accent-subtle border-accent text-foreground'
                        : 'bg-surface border-border hover:border-border-strong text-foreground-muted'
                    }`}
                  >
                    <div className="text-xs font-medium text-foreground">{pr.name}</div>
                    <div className="text-[11px] font-mono text-accent mt-0.5">{pr.badge}</div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-foreground-muted leading-relaxed">{provider.notes}</p>
            <div className="text-xs text-foreground-muted flex items-start gap-2 pt-1">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>
                In-session setup: run <code className="font-mono text-accent">/auth</code> or <code className="font-mono text-accent">/model</code>.
              </span>
            </div>
          </div>
        </div>

        {/* Right: Full-Height Dark Setup Console */}
        <div className="lg:col-span-7 bg-background-dark text-foreground p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-border-dark">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 border-b border-border-dark pb-2.5 font-mono text-[10px] text-foreground-subtle">
              <span className="inline-flex items-center gap-2 text-foreground-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                setup console
              </span>
              <span>{platform.runtime}</span>
            </div>
            <div className="text-xs font-mono text-accent">01 · {platform.label} setup</div>
            <CodeBlock code={platform.code} language="bash" filename={platform.filename} />
            {platform.downloads.length > 0 && (
              <div className="pt-2 space-y-2">
                <div className="text-xs font-mono text-foreground-muted">Direct v2.5.1 release binaries</div>
                <div className="flex flex-wrap gap-2">
                  {platform.downloads.map((dl) => (
                    <a
                      key={dl.label}
                      href={dl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-surface-dark border border-border-dark hover:border-accent text-xs font-mono text-foreground hover:text-accent transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      <span>{dl.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border-dark space-y-2">
            <div className="text-xs font-mono text-accent">02 · {provider.name} credentials</div>
            <CodeBlock code={provider.env} language="bash" filename={`${provider.id}.env`} />
          </div>
        </div>
      </div>

      {/* Step 03 & Step 04 Exposed Split */}
      <div className="ticked border border-border rounded-large overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
        <div className="relative overflow-hidden p-6 md:p-8 space-y-4 bg-background">
          <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[6rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">03</span>
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
            <span className="text-xs font-mono text-accent tabular-nums">Step 03 · /space &amp; /impact</span>
            <Terminal className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="text-lg font-display font-medium text-foreground">Launch inside any repository</h2>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Run M31A inside your repository root. Initialize an <code className="text-xs font-mono text-foreground">Engineering Workspace</code> in <code className="text-xs font-mono text-foreground">.m31a/.space/</code>, check workspace trust, and trace dependencies with <code className="text-xs font-mono text-foreground">/impact</code>.
          </p>
          <CodeBlock
            code={`cd /path/to/your/project\nm31a space init --depth standard\nm31a\n\n# Inspect dependency blast radius in-session:\n/impact status\n/impact explain src/index.ts`}
            language="bash"
            filename="quickstart.sh"
          />
        </div>

        <div className="relative overflow-hidden p-6 md:p-8 space-y-4 bg-background">
          <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[6rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">04</span>
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
            <span className="text-xs font-mono text-accent tabular-nums">Step 04 · WebFetch &amp; Embeddings</span>
            <Globe className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="text-lg font-display font-medium text-foreground">Optional Lightpanda &amp; independent embeddings</h2>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Configure Lightpanda in <code className="text-xs font-mono text-foreground">settings.json</code> to render JS-heavy docs in <code className="text-xs font-mono text-foreground">web_fetch</code> (bundled automatically in SEA native builds), and set <code className="text-xs font-mono text-foreground">M31A_EMBEDDING_PROVIDER</code> independently from chat.
          </p>
          <CodeBlock
            code={`{\n  "web": {\n    "renderer": "auto",\n    "lightpanda": { "executable": "lightpanda", "timeoutMs": 20000 }\n  },\n  "model": { "embeddingProvider": "nvidia-nim" }\n}`}
            language="json"
            filename="settings.json"
          />
        </div>
      </div>

      <nav className="pt-4 flex flex-wrap gap-6" aria-label="Further setup documentation">
        <Link className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5" href="/tutorials/telegram-remote-assistant">
          Telegram Remote Assistant tutorial <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <Link className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5" href="/features">
          Full capabilities catalog <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <Link className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5" href="/security">
          Security &amp; trust model <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
