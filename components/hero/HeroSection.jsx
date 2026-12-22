'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import AmbientParticles from '@/components/fx/AmbientParticles';
import HeroScene from './HeroScene';
import HeroDownloadDock from './HeroDownloadDock';

const PROVIDER_TICKER = [
  'Ink Terminal UI',
  'NVIDIA NIM',
  'Groq',
  'OpenRouter',
  'TokenRouter',
  'OrcaRouter',
  'RapidRouter',
  'Cloudflare Workers AI',
  'Specialist Agents',
  'Git Worktrees',
  'Native LSP',
  'Browser Agent',
  'History V2',
  'OpenCode Resume',
  'M31A Impact',
  'Telegram Remote',
  'Headless CI & Hub',
];

function ProviderTicker({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8" aria-hidden={ariaHidden || undefined}>
      {PROVIDER_TICKER.map((name) => (
        <span key={name} className="inline-flex items-center gap-8">
          <span>{name}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border-strong" />
        </span>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      {/* Blurred ambient hero video background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/start-screen.png"
          className="h-full w-full scale-105 object-cover opacity-35 blur-[5px] dark:opacity-25"
        >
          <source src="/videos/features.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <AmbientParticles className="pointer-events-none absolute inset-0 h-full w-full" density={1} />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-20">
        {/* Centered Antigravity-style tri-part hero */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Link
            href="/announcements"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3.5 py-1.5 text-xs text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <span className="font-mono text-[11px] font-medium text-foreground">New</span>
            <span aria-hidden="true" className="text-border-strong">·</span>
            <span>M31A v{version} is available</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
          </Link>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[clamp(2.6rem,5.5vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-foreground text-balance"
          >
            Terminal AI coding agent for real repositories
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-[18px]">
            Understand unfamiliar codebases, delegate to specialist agents, edit inside approval
            modes and sandboxes, and run across 7+ model providers, headless CI, or Telegram.
          </p>

          {/* Proof metrics */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-foreground-muted">
            <span className="inline-flex items-center gap-1.5">
              <strong className="font-mono font-semibold text-foreground">{downloadLabel}</strong>
              <span>downloads</span>
            </span>
            <span aria-hidden="true" className="text-border-strong">·</span>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <GithubIcon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
              <Star className="h-3 w-3 text-warning" strokeWidth={1.7} aria-hidden="true" />
              <strong className="font-mono font-semibold text-foreground">
                {repoMetrics?.stargazers_count?.toLocaleString() || '25'}
              </strong>
              <span>stars</span>
            </a>
            <span aria-hidden="true" className="text-border-strong">·</span>
            <span className="font-mono">MIT open source</span>
          </div>
        </div>

        {/* OS Download Dock */}
        <div className="mx-auto mt-10 max-w-2xl">
          <HeroDownloadDock />
        </div>

        {/* Spacious Product Surface */}
        <div className="mt-12 lg:mt-16">
          <div className="hero-terminal-frame p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[11px] text-[#9ca3af]">
              <span className="inline-flex items-center gap-2 text-[#f4f4f5]">
                <span className="h-2 w-2 rounded-full bg-[#34a853]" aria-hidden="true" />
                M31A Ink Terminal UI
              </span>
              <span className="hidden sm:inline">
                agents · lsp · history v2 · impact · remote
              </span>
            </div>
            <HeroScene />
          </div>
        </div>

        {/* Quiet Provider Strip */}
        <div className="mt-12 flex items-center gap-5 border-t border-border pt-6">
          <span className="shrink-0 font-mono text-[11px] text-foreground-subtle">
            Supported stack
          </span>
          <div className="marquee min-w-0 flex-1 py-1 text-xs font-medium text-foreground-muted">
            <div className="marquee-track">
              <ProviderTicker />
              <ProviderTicker ariaHidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
