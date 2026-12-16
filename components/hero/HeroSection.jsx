'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Starfield from '@/components/fx/Starfield';
import HeroScene from './HeroScene';
import HeroDownloadDock from './HeroDownloadDock';

const PROVIDER_TICKER = [
  'NVIDIA NIM',
  'Groq',
  'OpenRouter',
  'TokenRouter',
  'OrcaRouter',
  'Cloudflare Workers AI',
  'M31A Impact',
  'Engineering Workspace',
  'Native LSP',
  'OpenCode Resume',
  'Telegram Remote',
  'Headless CI',
];

const TICKER_DOTS = [
  'bg-everblush-green',
  'bg-everblush-yellow',
  'bg-everblush-cyan',
  'bg-everblush-blue',
  'bg-everblush-magenta',
  'bg-everblush-red',
];

function ProviderTicker({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8" aria-hidden={ariaHidden || undefined}>
      {PROVIDER_TICKER.map((name, index) => (
        <span key={name} className="inline-flex items-center gap-8">
          <span>{name}</span>
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${TICKER_DOTS[index % TICKER_DOTS.length]}`} />
        </span>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section id="hero" className="hero" data-visual="deep-field" aria-labelledby="hero-title">
      <Starfield className="hero-starfield" density={1.05} />
      <div className="hero-ruler" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-0 pt-10 sm:px-8 md:pt-14 lg:px-12">
        <div className="dimension mb-7">
          <span>PLATE 01 / 07</span>
          <span>REPOSITORY INTELLIGENCE SYSTEM</span>
          <span>LIVE DRAWING</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/announcements"
            className="group inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 font-mono text-[11px] text-foreground-muted backdrop-blur-sm transition-colors hover:border-border-strong hover:text-foreground"
          >
            <span className="status-dot" aria-hidden="true" />
            <span className="text-foreground">v{version}</span>
            <span className="text-foreground-subtle" aria-hidden="true">/</span>
            <span className="truncate">Engineering Workspace · 7 providers · MSI &amp; Choco</span>
            <ArrowRight
              className="h-3 w-3 shrink-0 text-accent transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>

          <span className="coordinate hidden items-center gap-2.5 md:inline-flex">
            <span aria-hidden="true" className="eb-tri">
              <span className="eb-dot eb-dot--green" />
              <span className="eb-dot eb-dot--yellow" />
              <span className="eb-dot eb-dot--cyan" />
            </span>
            mubasshira 31 autonomous · terminal ai coding agent
          </span>
        </div>

        <h1 id="hero-title" className="hero-title mt-8 max-w-[1160px] text-balance md:mt-10">
          Terminal AI coding agent
          <span className="block text-foreground-muted">
            that maps the whole <span className="text-accent">blast radius.</span>
          </span>
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-5">
            <p className="max-w-[34rem] text-pretty text-[14px] leading-relaxed text-foreground-muted sm:text-[15px]">
              M31A (Mubasshira 31 Autonomous) explores your repository, maps static dependencies
              with <span className="text-foreground">M31A Impact</span>, keeps specs and validation close
              in the <span className="text-foreground">Engineering Workspace</span>, and works inside
              explicit approval modes and sandboxes — across 7 model providers, CI, or Telegram.
            </p>

            <div className="mt-7">
              <HeroDownloadDock />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px] text-foreground-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 tabular-nums">
                <Download className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                {downloadLabel}
              </span>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 tabular-nums transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <Star className="h-3 w-3 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span>{repoMetrics?.stargazers_count?.toLocaleString() || '25'} stars</span>
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5">
                MIT · no telemetry
              </span>
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-7 lg:-mr-4 xl:-mr-8">
            <HeroScene />
          </div>
        </div>

        <div className="mt-10 flex items-center border-t border-border/80 sm:mt-12">
          <div className="marquee min-w-0 flex-1 py-3.5 font-mono text-[11px] tracking-[0.04em] text-foreground-subtle">
            <div className="marquee-track">
              <ProviderTicker />
              <ProviderTicker ariaHidden />
            </div>
          </div>
          <Link
            href="/architecture"
            className="inline-flex shrink-0 items-center gap-1 border-l border-border py-3.5 pl-4 font-mono text-[11px] text-foreground-muted transition-colors hover:text-accent"
          >
            inspect the runtime
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
