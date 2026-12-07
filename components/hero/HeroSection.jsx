'use client';

import Link from 'next/link';
import { ArrowRight, Download, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroAsciiCanvas from './HeroAsciiCanvas';
import HeroDownloadDock from './HeroDownloadDock';

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-background border-b border-border min-h-[calc(100vh-3.5rem)] flex items-center"
      aria-labelledby="hero-title"
    >
      {/* Full-bleed interactive ASCII background animation */}
      <HeroAsciiCanvas />

      {/* Subtle directional backdrop veil on the left for high typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent lg:w-[58%]"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 md:py-24">
        <div className="max-w-3xl animate-entrance stagger-1">
          <Link
            href="/announcements"
            className="inline-flex items-center gap-2 text-xs font-mono text-foreground-muted hover:text-foreground transition-colors mb-7 px-3 py-1.5 rounded-[6px] bg-surface/85 backdrop-blur-sm border border-border"
          >
            <span className="status-dot" aria-hidden="true" />
            <span className="text-foreground font-medium">M31A v{version}</span>
            <span className="text-foreground-subtle" aria-hidden="true">·</span>
            <span>TokenRouter, M31A Impact &amp; Native OS Binaries</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <h1
            id="hero-title"
            className="font-display font-medium text-foreground leading-[0.98] tracking-[-0.035em] text-balance mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)' }}
          >
            Terminal AI coding agent for real codebases
          </h1>

          <p className="text-base md:text-lg text-foreground-muted leading-relaxed max-w-2xl mb-8 text-pretty">
            Explore repositories with ripgrep, map static dependency blast radius with M31A Impact, apply reviewed patches inside sandboxes, and steer local runs from Telegram across NIM, Groq, OpenRouter, and TokenRouter.
          </p>

          {/* Direct OS Binary Downloads (Windows, macOS, Linux) + Get Started + npx */}
          <HeroDownloadDock />

          {/* Quiet live telemetry strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-foreground-subtle font-mono">
            <span className="inline-flex items-center gap-1.5 tabular-nums text-foreground-muted">
              <Download className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
              {downloadLabel}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 tabular-nums text-foreground-muted hover:text-accent transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <Star className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{repoMetrics?.stargazers_count?.toLocaleString() || '21'} stars</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>MIT License · Built binaries for Windows, macOS &amp; Linux</span>
          </div>
        </div>
      </div>
    </section>
  );
}
