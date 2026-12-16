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
  'NVIDIA NIM', 'Groq', 'OpenRouter', 'TokenRouter', 'OrcaRouter',
  'Cloudflare Workers AI', 'M31A Impact', 'Engineering Workspace',
  'Native LSP', 'OpenCode Resume', 'Telegram Remote', 'Headless CI',
];

function ProviderTicker({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8" aria-hidden={ariaHidden || undefined}>
      {PROVIDER_TICKER.map((name, index) => (
        <span key={name} className="inline-flex items-center gap-8">
          <span>{name}</span>
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${index % 3 === 0 ? 'bg-primary' : index % 3 === 1 ? 'bg-accent' : 'bg-everblush-cyan'}`} />
        </span>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section id="hero" className="hero hero-afterhours" aria-labelledby="hero-title">
      <Starfield className="hero-starfield" density={0.36} />
      <div className="hero-ambient hero-ambient--violet" aria-hidden="true" />
      <div className="hero-ambient hero-ambient--lime" aria-hidden="true" />

      <div className="hero-inner mx-auto w-full max-w-[1500px] px-5 pb-0 pt-8 sm:px-8 md:pt-12 lg:px-12">
        <div className="hero-topline flex flex-wrap items-center justify-between gap-3">
          <div className="hero-status">
            <span className="hero-status__pulse" aria-hidden="true" />
            <span>Autonomous engineering, in your terminal</span>
            <span className="hero-status__version">v{version}</span>
          </div>
          <span className="hero-coordinate">M31A / SYSTEM 02.6 / OPEN SOURCE</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 pb-12 pt-12 md:pt-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 lg:pb-16 lg:pt-16">
          <div className="hero-copy relative z-10 min-w-0">
            <p className="hero-eyebrow"><span className="hero-eyebrow__line" />Your next engineering teammate</p>
            <h1 id="hero-title" className="hero-title mt-6 max-w-[750px] text-balance">
              Ship the hard parts.
              <span className="hero-title__accent block">Keep the whole system in view.</span>
            </h1>
            <p className="hero-description mt-6 max-w-[34rem] text-pretty">
              M31A is an open-source AI engineer for real repositories. It traces what a change can touch,
              works across seven model providers, and keeps execution inside explicit approval modes and sandboxes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/getting-started" className="hero-primary-action">
                Start building <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <Link href="/architecture" className="hero-secondary-action">
                Explore the system <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 max-w-[420px]"><HeroDownloadDock /></div>
            <div className="hero-proof mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center gap-2"><Download className="h-3.5 w-3.5" aria-hidden="true" />{downloadLabel}</span>
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <Star className="h-3 w-3 text-accent" aria-hidden="true" />
                {repoMetrics?.stargazers_count?.toLocaleString() || '25'} stars
              </a>
              <span>MIT · no telemetry</span>
            </div>
          </div>

          <div className="hero-stage relative min-w-0">
            <div className="hero-stage__halo" aria-hidden="true" />
            <div className="hero-stage__label" aria-hidden="true"><span>LIVE SYSTEM VIEW</span><span>INTERACTIVE / 01</span></div>
            <HeroScene />
            <div className="hero-stage__caption" aria-hidden="true">
              <span>Repository context</span><span className="hero-stage__caption-dot" />
              <span>Impact analysis</span><span className="hero-stage__caption-dot" />
              <span>Guarded execution</span>
            </div>
          </div>
        </div>

        <div className="hero-marquee-wrap">
          <span className="hero-marquee-label">CONNECTED TO</span>
          <div className="marquee min-w-0 flex-1 py-4 font-mono text-[11px] tracking-[0.04em]">
            <div className="marquee-track"><ProviderTicker /><ProviderTicker ariaHidden /></div>
          </div>
          <Link href="/integrations" className="hero-marquee-link">
            All integrations <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
