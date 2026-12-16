'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroScene from './HeroScene';
import HeroDownloadDock from './HeroDownloadDock';

const PROVIDER_TICKER = [
  'NVIDIA NIM', 'Groq', 'OpenRouter', 'TokenRouter', 'OrcaRouter',
  'Cloudflare Workers AI', 'M31A Impact', 'Engineering Workspace',
  'Native LSP', 'OpenCode Resume', 'Telegram Remote', 'Headless CI',
];

function ProviderTicker({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-7 whitespace-nowrap pr-8" aria-hidden={ariaHidden || undefined}>
      {PROVIDER_TICKER.map((name, index) => (
        <span key={name} className="inline-flex items-center gap-7">
          <span>{name}</span>
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${index % 3 === 0 ? 'bg-accent' : index % 3 === 1 ? 'bg-everblush-cyan' : 'bg-everblush-blue'}`} />
        </span>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section id="hero" className="hero hero-tracefield" aria-labelledby="hero-title">
      <div className="hero-inner mx-auto w-full px-5 sm:px-8 lg:px-12">
        <div className="hero-topline">
          <div className="hero-status">
            <span className="hero-status__pulse" aria-hidden="true" />
            <span>Autonomous engineering / open source</span>
            <span className="hero-status__version">v{version}</span>
          </div>
          <span className="hero-coordinate">M31A / REPOSITORY INTELLIGENCE / 01</span>
        </div>

        <div className="hero-layout">
          <div className="hero-copy relative z-10 min-w-0">
            <p className="hero-eyebrow"><span className="hero-eyebrow__line" />Understand the change before the change</p>
            <h1 id="hero-title" className="hero-title">
              <span>See what</span>
              <span>your code</span>
              <span className="hero-title__accent">touches.</span>
            </h1>
            <p className="hero-description">
              M31A maps dependencies, coverage and execution paths before its agent edits your repository.
              Then it plans, acts and verifies—with approvals and isolation still in your hands.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/getting-started" className="hero-primary-action">
                Get started <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <Link href="/features" className="hero-secondary-action">
                Explore the impact engine <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 max-w-[420px]"><HeroDownloadDock /></div>
            <div className="hero-proof mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center gap-2"><Download className="h-3.5 w-3.5" aria-hidden="true" />{downloadLabel}</span>
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <Star className="h-3 w-3 text-accent" aria-hidden="true" />
                {repoMetrics?.stargazers_count?.toLocaleString() || '25'} stars
              </a>
              <span>MIT · no telemetry</span>
            </div>
          </div>

          <div className="hero-demo-shell relative min-w-0">
            <div className="hero-demo-topline">
              <span>01 / live product preview</span>
              <span>Switch views inside the terminal</span>
            </div>
            <HeroScene />
            <div className="hero-demo-footline">
              <span>Impact graph</span>
              <span>Agent workspace</span>
              <span>Guarded execution</span>
            </div>
          </div>
        </div>

        <div className="hero-marquee-wrap">
          <span className="hero-marquee-label">CONNECTED SYSTEMS</span>
          <div className="marquee min-w-0 flex-1 py-4 font-mono text-[11px] tracking-[0.035em]">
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
