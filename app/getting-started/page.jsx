import Link from 'next/link';
import { Download } from 'lucide-react';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Getting Started with M31A',
  description:
    'Install M31A via OS-native binaries or npm, configure NVIDIA NIM, Groq, OpenRouter, or TokenRouter, and start your first terminal coding-agent session.',
  path: '/getting-started',
  keywords: ['install M31A', 'M31A quickstart', 'M31A binaries', 'TokenRouter', 'terminal AI coding agent'],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Getting Started with M31A',
  description: 'Install M31A via OS-native installers or npm, configure a model provider, and start a coding-agent session.',
  mainEntityOfPage: siteConfig.url + '/getting-started',
  about: { '@type': 'SoftwareApplication', name: siteConfig.fullName, url: siteConfig.url },
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  publisher: { '@type': 'Organization', name: siteConfig.author.organization, url: 'https://tonmoyinfrastructure.org' },
};

const steps = [
  {
    title: 'Choose npm or an OS-native installer',
    description:
      'OS-native installers and release binaries embed Node.js SEA and ripgrep with no preinstalled Node.js required (Linux requires glibc >= 2.28). For npm or npx installs, Node.js 20+ is required.',
    command: 'npx m31a\n# Or install globally\nnpm install --global m31a',
  },
  {
    title: 'Configure a model provider',
    description:
      'NVIDIA NIM is the default provider, with built-in support for Groq, OpenRouter, TokenRouter, and custom OpenAI-compatible endpoints. You can also configure keys interactively inside the TUI using /auth or /model.',
    command:
      'export NVIDIA_API_KEY="nvapi-..."\n# Optional built-in providers:\n# export GROQ_API_KEY="gsk_..."\n# export OPENROUTER_API_KEY="sk-or-..."\n# export TOKENROUTER_API_KEY="tr-..."',
  },
  {
    title: 'Start in a project directory',
    description:
      'Run M31A from the repository root you want to work on. M31A loads M31A.md conventions, indexes M31A Impact dependencies, and enforces workspace trust and approval modes.',
    command: 'cd /path/to/your/project\nm31a',
  },
];

const NATIVE_PACKAGES = [
  {
    platform: 'macOS Apple Silicon',
    files: [
      { label: '.dmg', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-darwin-arm64.dmg' },
      { label: '.pkg', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-darwin-arm64.pkg' },
      { label: '.tar.gz', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-darwin-arm64.tar.gz' },
    ],
  },
  {
    platform: 'macOS Intel x64',
    files: [
      { label: '.dmg', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-darwin-x64.dmg' },
      { label: '.pkg', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-darwin-x64.pkg' },
      { label: '.tar.gz', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-darwin-x64.tar.gz' },
    ],
  },
  {
    platform: 'Linux x86_64',
    files: [
      { label: '.deb', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a_0.2.4_amd64.deb' },
      { label: '.rpm', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-0.2.4.x86_64.rpm' },
      { label: '.pkg.tar.zst (Arch)', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-0.2.4-x86_64.pkg.tar.zst' },
      { label: '.tar.gz', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-linux-x64.tar.gz' },
    ],
  },
  {
    platform: 'Linux ARM64',
    files: [
      { label: '.deb', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a_0.2.4_arm64.deb' },
      { label: '.rpm', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-0.2.4.aarch64.rpm' },
      { label: '.tar.gz', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-linux-arm64.tar.gz' },
    ],
  },
  {
    platform: 'Windows x64',
    files: [
      { label: '.exe', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-win32-x64.exe' },
      { label: '.zip', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-win32-x64.zip' },
    ],
  },
  {
    platform: 'Verification & Source',
    files: [
      { label: 'SHA256SUMS.txt', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/SHA256SUMS.txt' },
      { label: 'm31a-0.2.4.tgz', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-0.2.4.tgz' },
      { label: 'bundle.tar.gz', url: 'https://github.com/eshanized/M31A/releases/download/v0.2.4/m31a-v0.2.4-bundle.tar.gz' },
    ],
  },
];

export default function GettingStartedPage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <JsonLd data={structuredData} />
      <Container size="default">
        <header className="max-w-3xl mb-10 md:mb-12">
          <p className="text-xs font-mono text-foreground-subtle mb-3">Quickstart</p>
          <h1 className="font-display font-medium text-foreground text-balance">
            Start using M31A in your terminal
          </h1>
          <p className="mt-4 text-base text-foreground-muted leading-relaxed text-pretty">
            Install via npx, npm, or an OS-native package, authenticate your model provider, and launch M31A inside any repository.
          </p>
        </header>

        <section className="max-w-4xl space-y-6" aria-label="Installation steps">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-[14px] border border-border bg-surface p-5 md:p-7">
              <p className="text-xs font-mono text-foreground-subtle mb-2 tabular-nums">
                Step 0{index + 1}
              </p>
              <h2 className="text-xl md:text-2xl font-medium text-foreground">{step.title}</h2>
              <p className="mt-2 text-sm md:text-base text-foreground-muted leading-relaxed">{step.description}</p>
              <pre className="mt-4 overflow-x-auto rounded-[8px] border border-[#252c3b] bg-[#0b0d14] text-[#eef0f5] p-4 text-xs font-mono leading-relaxed">
                <code>{step.command}</code>
              </pre>
            </article>
          ))}
        </section>

        <section className="max-w-4xl mt-12" aria-label="OS-native installers and binaries">
          <h2 className="text-2xl font-medium text-foreground">OS-native installers &amp; binaries (v0.2.4)</h2>
          <p className="mt-2 text-sm md:text-base text-foreground-muted leading-relaxed">
            Standalone SEA binaries embed Node.js and ripgrep so no system Node.js runtime is needed. Verify downloads against <code className="text-xs font-mono">SHA256SUMS.txt</code>.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {NATIVE_PACKAGES.map((group) => (
              <div key={group.platform} className="rounded-[14px] border border-border bg-surface p-5 space-y-3">
                <h3 className="text-sm font-medium text-foreground">{group.platform}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.files.map((file) => (
                    <a
                      key={file.label}
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-surface-muted border border-border hover:border-border-strong text-xs font-mono text-foreground hover:text-accent transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                      <span>{file.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-4xl mt-12">
          <h2 className="text-2xl font-medium text-foreground">Provider &amp; web search configuration</h2>
          <p className="mt-3 text-sm md:text-base text-foreground-muted leading-relaxed">
            M31A ships built-in adapters for NVIDIA NIM, Groq, OpenRouter, and TokenRouter. Use <code className="text-xs font-mono">/auth</code> and <code className="text-xs font-mono">/model</code> interactively or inspect catalogs from the CLI.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-[8px] border border-[#252c3b] bg-[#0b0d14] text-[#eef0f5] p-4 text-xs font-mono leading-relaxed">
            <code>{'m31a models providers\nm31a models list --all'}</code>
          </pre>
          <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
            Source-backed web search uses Exa (<code className="text-xs font-mono">EXA_API_KEY</code>); direct <code className="text-xs font-mono">web_fetch</code> works without it and supports optional Lightpanda JavaScript rendering.
          </p>
        </section>

        <nav className="mt-12 flex flex-wrap gap-4" aria-label="Further setup documentation">
          <Link className="text-sm font-medium text-accent hover:underline" href="/tutorials/telegram-remote-assistant">
            Telegram Remote Assistant tutorial
          </Link>
          <a className="text-sm font-medium text-accent hover:underline" href={siteConfig.links.docs + 'docs/getting-started/quickstart'} target="_blank" rel="noopener noreferrer">
            Full quickstart documentation
          </a>
          <a className="text-sm font-medium text-accent hover:underline" href={siteConfig.links.docs + 'docs/getting-started/authentication'} target="_blank" rel="noopener noreferrer">
            Authentication guide
          </a>
          <Link className="text-sm font-medium text-accent hover:underline" href="/security">
            Read the security model
          </Link>
          <a className="text-sm font-medium text-accent hover:underline" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            Inspect source on GitHub
          </a>
        </nav>
      </Container>
    </div>
  );
}
