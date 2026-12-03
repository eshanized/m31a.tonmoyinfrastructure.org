'use client';

import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroDemonstration from './HeroDemonstration';
import QuickInstallPill from './QuickInstallPill';

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();

  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden pt-16 md:pt-24 pb-20 md:pb-32 bg-background"
      aria-labelledby="hero-title"
    >
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Copy */}
          <div className="lg:col-span-5 lg:col-start-1 max-w-xl animate-entrance stagger-1">
            {/* Category tag */}
            <Link
              href="/announcements"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface-muted border border-border text-xs text-foreground-muted hover:border-border-strong hover:text-foreground transition-colors mb-6"
            >
              <span className="status-dot" aria-hidden="true" />
              <span className="font-medium text-foreground">M31A v{version}</span>
              <span className="text-foreground-subtle">·</span>
              <span>Latest announcements</span>
              <ArrowRight className="w-3.5 h-3.5 text-foreground-subtle" aria-hidden="true" />
            </Link>

            {/* Headline */}
            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-display font-medium tracking-tight text-foreground leading-[1.05] text-balance mb-6"
            >
              Agentic coding in your terminal.
            </h1>

            {/* Subheadline */}
            <p className="text-base md:text-lg text-foreground-muted leading-relaxed max-w-xl mb-8 text-balance">
              M31A explores your codebase, proposes changes as visible patches, runs your tests, and saves checkpoints — so you stay in control of every edit.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
              <Link
                href="/features"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Get started
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg w-full sm:w-auto"
              >
                <GithubIcon className="w-4 h-4" aria-hidden="true" />
                GitHub
              </Link>
            </div>

            {/* Install pill */}
            <QuickInstallPill command={siteConfig.installCommand} />

            {/* Meta line */}
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-foreground-subtle font-mono">
              <span className="flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                {downloadLabel}/mo
              </span>
              <span className="flex items-center gap-1.5">
                <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                {repoMetrics?.stargazers_count?.toLocaleString() || '—'} stars
              </span>
              <span className="flex items-center gap-1.5">
                <span className="status-dot" aria-hidden="true" />
                Runtime ready
              </span>
            </div>
          </div>

          {/* Right: Terminal demonstration — the moment */}
          <div className="lg:col-span-7 lg:col-start-6 animate-entrance stagger-2" style={{ animationDelay: '120ms' }}>
            <HeroDemonstration />
          </div>
        </div>
      </div>
    </section>
  );
}