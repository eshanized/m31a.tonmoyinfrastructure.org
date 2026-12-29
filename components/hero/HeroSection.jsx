'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Copy, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { INSTALL_COMMANDS } from '@/lib/install-config';
import { formatDownloadCount } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroDownloadDock from './HeroDownloadDock';

const APPROVAL_MODES = [
  {
    id: 'act',
    label: 'Act',
    tag: 'act',
    tone: 'pass',
    note: 'runs edits & commands inside sandbox boundaries',
  },
  {
    id: 'auto_edit',
    label: 'Auto-Edit',
    tag: 'auto-edit',
    tone: 'warn',
    note: 'applies scoped patches, confirms shell execution',
  },
  {
    id: 'plan',
    label: 'Plan',
    tag: 'plan · read-only',
    tone: 'info',
    note: 'inspects repo & AST graph without modifying files',
  },
];

const QUICKSTART_SURFACES = [
  {
    id: 'tui',
    hotkey: 'Alt+1',
    title: 'Interactive TUI',
    short: 'diff & verify',
    command: 'm31a "Add a /health endpoint and run the tests"',
    lines: [
      { kind: 'info', label: 'plan', text: 'Inspect route registration, patch src/routes/health.ts, run npm test' },
      { kind: 'del', label: '  12', text: '- return [usersRoute];' },
      { kind: 'add', label: '  12', text: '+ return [usersRoute, healthRoute];' },
      { kind: 'pass', label: 'pass', text: 'npm test — 12 passed, 0 failed · History V2 checkpoint #14 saved' },
    ],
    meta: 'nvidia/nemotron-3-ultra-550b · apply_patch · checkpoint #14',
  },
  {
    id: 'impact',
    hotkey: 'Alt+2',
    title: 'M31A Impact',
    short: 'AST & LCOV graph',
    command: 'm31a "/impact explain src/commands/about.ts"',
    lines: [
      { kind: 'info', label: 'graph', text: 'SemanticDependencyGraph · 2,418 indexed files · 38ms' },
      { kind: 'plain', label: ' d1 ', text: 'acpCommandHandler.ts (1 direct caller)' },
      { kind: 'plain', label: ' d2 ', text: 'acpSession.ts (27 transitive callers) → d6 m31a.tsx' },
      { kind: 'pass', label: 'risk', text: 'LOW 12/100 · 68.4% LCOV measured (unmeasured kept distinct)' },
    ],
    meta: 'deterministic AST graph first · model interprets evidence',
  },
  {
    id: 'ci',
    hotkey: 'Alt+3',
    title: 'Headless CI',
    short: 'stream-json',
    command: 'm31a -p "Review the diff for bugs" --output-format json',
    lines: [
      { kind: 'plain', label: 'mode', text: 'same tools, approval policy, and sandbox as interactive TUI' },
      { kind: 'plain', label: 'json', text: '{ "status": "success", "findings": [], "filesChanged": 3 }' },
      { kind: 'pass', label: 'exit', text: 'exit 0 · stream live events with --output-format stream-json' },
    ],
    meta: 'worktree · Docker / AppContainer / Seatbelt isolation',
  },
  {
    id: 'remote',
    hotkey: 'Alt+4',
    title: 'Telegram Remote',
    short: 'm31a remote',
    command: 'm31a remote connect',
    lines: [
      { kind: 'plain', label: 'link', text: 'Outbound WebSocket relay connected · no inbound ports opened' },
      { kind: 'plain', label: 'auth', text: 'Workspace allowlist verified with 256-bit gateway secret' },
      { kind: 'info', label: 'gate', text: 'Inline approval: apply_patch → src/auth/session.ts (+14 -3)' },
      { kind: 'pass', label: 'keys', text: 'Commands: /pair · /new · /status · /cancel · /model' },
    ],
    meta: 'paired · local keys never leave your machine',
  },
];

const PROVIDERS_RAIL = [
  { name: 'NVIDIA NIM', note: 'active', active: true },
  { name: 'Groq', note: 'ready', active: false },
  { name: 'OpenRouter', note: 'ready', active: false },
  { name: 'TokenRouter', note: 'ready', active: false },
  { name: 'OrcaRouter', note: 'ready', active: false },
  { name: 'RapidRouter', note: 'ready', active: false },
  { name: 'Cloudflare AI', note: 'ready', active: false },
];

export default function HeroSection() {
  const { repoMetrics, version, npmDownloadStats } = useLiveMetrics();
  const [selectedOS, setSelectedOS] = useState('linux');
  const [modeIndex, setModeIndex] = useState(1); // Auto-Edit default matching start-screen.png
  const [activeSurfaceId, setActiveSurfaceId] = useState('tui');
  const [copied, setCopied] = useState(false);

  const activeMode = APPROVAL_MODES[modeIndex];
  const activeSurface =
    QUICKSTART_SURFACES.find((s) => s.id === activeSurfaceId) || QUICKSTART_SURFACES[0];
  const downloadLabel = formatDownloadLabel(downloads);
  const compactDownloads = downloadLabel
    .replace(/\s*downloads\s*\/\s*month\s*on\s*npm/i, '/mo')
    .replace(/\s*downloads\s*\/\s*month/i, '/mo');
  const starCount = repoMetrics?.stargazers_count?.toLocaleString() || '25';

  const activeCliCommand =
    selectedOS === 'windows' ? INSTALL_COMMANDS.powershell : INSTALL_COMMANDS.unix;

  const handleSelectOS = useCallback((osKey) => {
    setSelectedOS(osKey);
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeCliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (event) => {
    if (event.shiftKey && event.key === 'Tab') {
      event.preventDefault();
      setModeIndex((i) => (i + 1) % APPROVAL_MODES.length);
      return;
    }
    if (event.altKey && ['1', '2', '3', '4'].includes(event.key)) {
      event.preventDefault();
      const target = QUICKSTART_SURFACES[Number(event.key) - 1];
      if (target) setActiveSurfaceId(target.id);
    }
  };

  return (
    <section
      id="hero"
      className="hero-tui"
      aria-labelledby="hero-title"
      data-mode={activeMode.id}
      onKeyDown={handleKeyDown}
    >
      {/* 1. Full-bleed TUI top status bar */}
      <div className="hero-tui-topbar border-b hero-tui-border">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8 font-mono text-[11.5px]">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium hero-tui-fg whitespace-nowrap">
              <span className="hero-tui-accent" aria-hidden="true">◆</span>
              <span>M31A v{version}</span>
            </span>
            <span className="hero-tui-subtle hidden sm:inline" aria-hidden="true">│</span>
            <Link
              href="/announcements"
              className="group inline-flex min-w-0 items-center gap-1 hero-tui-muted transition-colors hover:text-[rgb(var(--tui-fg))] truncate"
            >
              <span className="truncate">v{version} release notes</span>
              <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div
              className="flex items-center gap-2.5 sm:gap-3.5"
              role="group"
              aria-label="Preview approval mode"
            >
              {APPROVAL_MODES.map((mode, idx) => {
                const isSelected = idx === modeIndex;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setModeIndex(idx)}
                    aria-pressed={isSelected}
                    data-tone={mode.tone}
                    className={`hero-tui-mode-btn inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                      isSelected ? 'is-active' : ''
                    }`}
                  >
                    <span aria-hidden="true">{isSelected ? '●' : '○'}</span>
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setModeIndex((i) => (i + 1) % APPROVAL_MODES.length)}
              className="hidden md:inline-flex items-center gap-1 hero-tui-subtle transition-colors hover:text-[rgb(var(--tui-fg))] whitespace-nowrap"
            >
              <span className="hero-tui-keycap">⇧Tab</span>
              <span>switch</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Edge-to-edge split-pane TUI body */}
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Primary Pane — Headline, CTA, Live Interactive TUI Preview */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-8 xl:col-span-9">
          <div className="px-4 pb-5 pt-7 sm:px-6 sm:pt-9 lg:px-8 lg:pb-6 lg:pt-8 xl:px-10 xl:pb-8 xl:pt-11">
            {/* Minimal brand rule echoing M31A lightning slash */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] hero-tui-muted">
              <span className="inline-block h-3.5 w-[2px] shrink-0 -skew-x-[18deg] bg-[#FF493F]" aria-hidden="true" />
              <span>mubasshira 31 autonomous</span>
              <span className="hidden sm:inline hero-tui-subtle" aria-hidden="true">·</span>
              <span className="hidden sm:inline hero-tui-subtle">ink tui &amp; core runtime</span>
            </div>

            <h1
              id="hero-title"
              className="mt-4 max-w-[20ch] font-display text-[clamp(2.1rem,4.35vw,4.05rem)] font-semibold leading-[1.03] tracking-[-0.038em] hero-tui-fg text-balance xl:mt-5"
            >
              Terminal AI coding agent for real repositories
            </h1>

            <p className="mt-3.5 max-w-[58ch] text-pretty text-[15px] leading-[1.6] hero-tui-muted sm:text-[16px] xl:mt-4 xl:leading-[1.65]">
              Understand unfamiliar codebases, delegate to specialist agents, edit inside approval
              modes and sandboxes, and run across 7+ model providers, headless CI, or Telegram.
            </p>

            {/* Primary CTA + OS-synced CLI install line */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center xl:mt-7 xl:gap-3">
              <Link
                href="/features"
                className="hero-tui-cta inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[5px] px-5 font-mono text-[13px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Get started</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleCopy}
                title="Click to copy official install command"
                aria-label="Click to copy official install command"
                className="group flex h-11 min-w-0 flex-1 items-center justify-between gap-3 rounded-[5px] border px-3.5 font-mono text-[12px] hero-tui-border hero-tui-well transition-colors hover:border-[rgb(var(--tui-border-strong))]"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <span className="hero-tui-accent shrink-0" aria-hidden="true">$</span>
                  <span className="truncate hero-tui-fg">{activeCliCommand}</span>
                </span>
                {copied ? (
                  <span className="inline-flex shrink-0 items-center gap-1 hero-tui-pass text-[11px]">
                    <Check className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                    <span>copied</span>
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 hero-tui-subtle transition-colors group-hover:text-[rgb(var(--tui-fg))]" strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Interactive Quick-Start TUI Output Area (borderless inline surface) */}
          <div className="border-t hero-tui-border px-4 py-4 sm:px-6 lg:px-8 lg:py-4 xl:px-10 xl:py-6">
            {/* Quick-start selector strip modeled directly on start-screen.png */}
            <div
              className="flex flex-wrap items-center gap-1.5 pb-3.5 font-mono text-[11px] sm:gap-2 xl:pb-4"
              role="tablist"
              aria-label="M31A surface previews"
            >
              <span className="hero-tui-fg font-medium mr-1">▸ Quick start</span>
              {QUICKSTART_SURFACES.map((surface) => {
                const isActive = surface.id === activeSurfaceId;
                return (
                  <button
                    key={surface.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSurfaceId(surface.id)}
                    className={`hero-tui-surface-tab inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-1 transition-colors whitespace-nowrap ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    <span className="hero-tui-pass">{surface.hotkey}</span>
                    <span>{surface.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active surface command & live output rows */}
            <div
              role="tabpanel"
              aria-label={activeSurface.title}
              key={activeSurface.id}
              className="hero-tui-output tui-line-in space-y-2.5 font-mono text-[12px] leading-[1.55] xl:space-y-3 xl:leading-[1.6]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-l-2 hero-tui-mode-bar pl-3 py-0.5">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className="hero-tui-mode-text shrink-0 font-semibold" aria-hidden="true">❯</span>
                  <span className="min-w-0 break-words hero-tui-fg">
                    {activeSurface.command}
                    <span className="hero-tui-caret ml-1 inline-block h-[0.95em] w-[0.48em] align-[-0.12em]" aria-hidden="true" />
                  </span>
                </div>
                <span className="hidden xl:inline shrink-0 text-[11px] hero-tui-subtle">
                  {activeSurface.meta}
                </span>
              </div>

              <div className="space-y-1 pl-0 sm:pl-3">
                {activeSurface.lines.map((line, index) => (
                  <div key={`${activeSurface.id}-${index}`} className="flex items-start gap-3">
                    <span className={`w-12 shrink-0 text-[11px] tabular-nums ${
                      line.kind === 'pass'
                        ? 'hero-tui-pass'
                        : line.kind === 'del'
                          ? 'hero-tui-danger'
                          : line.kind === 'add'
                            ? 'hero-tui-pass'
                            : line.kind === 'info'
                              ? 'hero-tui-info'
                              : 'hero-tui-subtle'
                    }`}>
                      {line.label}
                    </span>
                    <span className={`min-w-0 break-words ${
                      line.kind === 'pass'
                        ? 'hero-tui-pass'
                        : line.kind === 'del'
                          ? 'hero-tui-danger'
                          : line.kind === 'add'
                            ? 'hero-tui-pass'
                            : 'hero-tui-muted'
                    }`}>
                      {line.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Telemetry & Install Rail (mirrors upstream start-screen.png right column) */}
        <aside
          className="hero-tui-rail flex min-w-0 flex-col justify-between gap-4 border-t hero-tui-border px-4 py-5 sm:px-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:px-5 lg:py-5 xl:col-span-3 xl:gap-6 xl:px-6 xl:py-7"
          aria-label="Workspace telemetry and downloads"
        >
          <div className="space-y-4 font-mono text-[11px] xl:space-y-5">
            {/* Workspace / proof telemetry */}
            <div className="space-y-1.5 border-b hero-tui-border pb-3.5 xl:space-y-2 xl:pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="hero-tui-subtle">workspace</span>
                <span className="hero-tui-pass">MIT · OSS</span>
              </div>
              <div className="space-y-2 border-b hero-tui-border pb-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="hero-tui-muted">npm downloads</span>
                  <a href="https://www.npmjs.com/package/m31a" target="_blank" rel="noopener noreferrer" className="hero-tui-subtle hover:underline">npm ↗</a>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['7d', npmDownloadStats?.weekly],
                    ['30d', npmDownloadStats?.monthly],
                    [npmDownloadStats?.lifetime?.label === 'last 18 months' ? '18mo' : 'lifetime', npmDownloadStats?.lifetime],
                  ].map(([label, stats]) => (
                    <div key={label} className="min-w-0">
                      <div className="hero-tui-subtle text-[10px]">{label}</div>
                      <div className="hero-tui-fg font-medium tabular-nums" title={stats?.available ? `${stats.downloads.toLocaleString()} downloads` : 'Statistics unavailable'}>
                        {formatDownloadCount(stats)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="hero-tui-muted">Chocolatey</span>
                  <a href="https://community.chocolatey.org/packages/m31a/2.7.1" target="_blank" rel="noopener noreferrer" className="hero-tui-subtle hover:underline">package ↗</a>
                </div>
                <div className="grid grid-cols-3 gap-2 items-center">
                  <div className="min-w-0">
                    <div className="hero-tui-subtle text-[10px]">7d</div>
                    <div className="hero-tui-fg">—</div>
                  </div>
                  <div className="min-w-0">
                    <div className="hero-tui-subtle text-[10px]">30d</div>
                    <div className="hero-tui-fg">—</div>
                  </div>
                  <div className="min-w-0">
                    <div className="hero-tui-subtle text-[10px]">lifetime</div>
                    <a href="https://community.chocolatey.org/packages/m31a/2.7.1" target="_blank" rel="noopener noreferrer" aria-label="View M31A lifetime Chocolatey downloads">
                      <img
                        src="https://img.shields.io/chocolatey/dt/m31a?label=total&cacheSeconds=3600"
                        alt="Chocolatey total downloads"
                        loading="lazy"
                        className="max-w-full"
                      />
                    </a>
                  </div>
                </div>
                <p className="hero-tui-subtle text-[9px] leading-relaxed">Chocolatey publishes a cumulative total only; period breakdowns are not available from its public stats.</p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="hero-tui-muted">github</span>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hero-tui-fg font-medium transition-colors hover:underline tabular-nums"
                >
                  <GithubIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <Star className="h-3 w-3 shrink-0 hero-tui-warn" strokeWidth={1.7} aria-hidden="true" />
                  <span>{starCount}</span>
                </a>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="hero-tui-muted">mode</span>
                <span className="hero-tui-mode-text font-medium">{activeMode.tag}</span>
              </div>
            </div>

            {/* OS Binary Dock inside the right rail */}
            <HeroDownloadDock
              variant="rail"
              selectedOS={selectedOS}
              onSelectOS={handleSelectOS}
            />

            {/* Providers summary list matching upstream sidebar */}
            <div className="hidden lg:block space-y-1.5 border-t hero-tui-border pt-4">
              <div className="flex items-center justify-between">
                <span className="hero-tui-subtle">providers (7+)</span>
                <span className="hero-tui-subtle">byo key</span>
              </div>
              <ul className="space-y-1">
                {PROVIDERS_RAIL.map((provider) => (
                  <li key={provider.name} className="flex items-center justify-between gap-2 whitespace-nowrap">
                    <span className={`truncate ${provider.active ? 'hero-tui-fg font-medium' : 'hero-tui-muted'}`}>
                      {provider.active ? '• ' : ''}{provider.name}
                    </span>
                    <span className={`shrink-0 text-[10px] ${provider.active ? 'hero-tui-pass' : 'hero-tui-subtle'}`}>
                      {provider.active ? 'default ✓' : provider.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-between border-t hero-tui-border pt-3 font-mono text-[10.5px] hero-tui-subtle">
            <span>sandbox: fail-closed</span>
            <Link href="/architecture" className="hero-tui-link hover:underline">
              /arch
            </Link>
          </div>
        </aside>
      </div>

      {/* 3. Full-bleed TUI bottom status footer bar */}
      <div className="hero-tui-footer border-t hero-tui-border">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8 font-mono text-[11px]">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="hero-tui-mode-text shrink-0 font-medium">
              [{activeMode.tag}]
            </span>
            <span className="truncate hero-tui-subtle">{activeMode.note}</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 hero-tui-subtle whitespace-nowrap">
            <span>
              <span className="hero-tui-keycap">⇧Tab</span> mode
            </span>
            <span>
              <span className="hero-tui-keycap">Alt+1–4</span> surface
            </span>
            <span>
              <span className="hero-tui-keycap">⌘K</span> palette
            </span>
            <span className="hidden md:inline">· 1 M31A.md · 49 skills</span>
          </div>
        </div>
      </div>
    </section>
  );
}
