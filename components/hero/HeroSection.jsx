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
      className="relative w-full py-12 md:py-20 lg:py-24 bg-background"
      aria-labelledby="hero-title"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-5 min-w-0 w-full animate-entrance stagger-1">
            <Link
              href="/announcements"
              className="inline-flex items-center gap-2 text-xs font-mono text-foreground-muted hover:text-foreground transition-colors mb-6"
            >
              <span className="status-dot" aria-hidden="true" />
              <span className="text-foreground font-medium">M31A v{version}</span>
              <span className="text-foreground-subtle" aria-hidden="true">·</span>
              <span>TokenRouter, Impact &amp; Native Binaries</span>
              <ArrowRight className="w-3.5 h-3.5 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-medium tracking-tight text-foreground leading-[1.05] text-balance mb-5"
            >
              Terminal AI coding agent for real codebases
            </h1>

            <p className="text-base md:text-[18px] text-foreground-muted leading-[1.55] max-w-lg mb-8 text-pretty">
              Explore repositories, trace static dependency blast radius with M31A Impact, apply reviewed patches, and control local runs from Telegram across NIM, Groq, OpenRouter, and TokenRouter.
            </p>

            {/* One primary + one secondary action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <Link
                href="/features"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Get started
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg w-full sm:w-auto"
              >
                <GithubIcon className="w-4 h-4" aria-hidden="true" />
                GitHub
              </a>
            </div>

            <QuickInstallPill command={siteConfig.installCommand} />

            {/* Meta line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-foreground-subtle font-mono">
              <span className="flex items-center gap-1.5 tabular-nums">
                <Download className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                {downloadLabel}
              </span>
              <span className="flex items-center gap-1.5 tabular-nums">
                <GithubIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {repoMetrics?.stargazers_count?.toLocaleString() || '—'} stars
              </span>
              <span>MIT · OS-native &amp; npm</span>
            </div>
          </div>

          {/* Right: Interactive terminal + Impact + Remote + Intro video */}
          <div className="lg:col-span-7 min-w-0 w-full animate-entrance stagger-2">
            <HeroDemonstration />
          </div>
        </div>
      </div>
    </section>
  );
}
