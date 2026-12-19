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
  'bg-everblush-magenta',
  'bg-everblush-orange',
  'bg-everblush-blue',
];

function ProviderTicker({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-7 whitespace-nowrap pr-7" aria-hidden={ariaHidden || undefined}>
      {PROVIDER_TICKER.map((name, index) => (
        <span key={name} className="inline-flex items-center gap-7">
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
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <Starfield className="hero-starfield" density={0.42} />

      <div className="hero-inner relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="hero-topline flex flex-wrap items-center justify-between gap-3">
          <Link href="/announcements" className="hero-release-link group inline-flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            <span className="font-medium text-foreground">M31A v{version}</span>
            <span aria-hidden="true" className="text-foreground-subtle">·</span>
            <span>What’s new</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} aria-hidden="true" />
          </Link>
          <span className="hero-topline-note">OPEN SOURCE <span>·</span> MIT LICENSED <span>·</span> BUILT FOR REAL REPOSITORIES</span>
        </div>

        <div className="hero-intro">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            THE ENGINEERING AGENT THAT LOOKS BEYOND THE FILE
          </p>

          <h1 id="hero-title" className="hero-title text-balance">
            An AI coding agent that sees
            <span className="block">the <span className="hero-title-accent">whole system.</span></span>
          </h1>

          <div className="hero-copy-row">
            <p className="hero-description">
              M31A explores your repository, maps dependencies with <strong>M31A Impact</strong>,
              tracks engineering work, and executes through approvals and sandboxes.
              Understand the blast radius before the first edit.
            </p>

            <div className="hero-download-area">
              <HeroDownloadDock />
            </div>
          </div>
        </div>

        <div className="hero-product-shell">
          <div className="hero-product-caption">
            <span><span className="hero-product-live" aria-hidden="true" /> LIVE PRODUCT SURFACE</span>
            <span>START HERE <span aria-hidden="true">/</span> IMPACT <span aria-hidden="true">/</span> WORKSPACE</span>
          </div>
          <HeroScene />
        </div>

        <div className="hero-proof-row">
          <div className="hero-proof-stats">
            <span className="hero-proof-item">
              <Download className="h-4 w-4" aria-hidden="true" />
              <strong>{downloadLabel}</strong>
              <span>downloads</span>
            </span>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="hero-proof-item hover:text-foreground">
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
              <Star className="h-3.5 w-3.5 hero-proof-star" aria-hidden="true" />
              <strong>{repoMetrics?.stargazers_count?.toLocaleString() || '25'}</strong>
              <span>GitHub stars</span>
            </a>
            <span className="hero-proof-item">
              <span className="hero-proof-license">MIT</span>
              <strong>Open source</strong>
              <span>no telemetry</span>
            </span>
          </div>

          <Link href="/architecture" className="hero-inspect-link">
            Inspect the runtime <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="hero-provider-strip">
          <span className="hero-provider-label">WORKS WITH</span>
          <div className="marquee min-w-0 flex-1 py-3">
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
