'use client';

import Link from 'next/link';
import { ArrowRight, Download, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroCartographyCanvas from './HeroCartographyCanvas';
import HeroDemonstration from './HeroDemonstration';
import QuickInstallPill from './QuickInstallPill';

const TELEMETRY_PINS = [
  {
    id: 'impact',
    label: 'M31A Impact',
    value: '28 affected files',
    position: 'top-[6%] left-[2%]',
  },
  {
    id: 'callers',
    label: 'SemanticDependencyGraph',
    value: 'depth 2 · 27 callers',
    position: 'top-[22%] right-[0%]',
  },
  {
    id: 'lcov',
    label: 'LCOV Coverage',
    value: '42.85% measured',
    position: 'bottom-[20%] right-[2%]',
  },
  {
    id: 'remote',
    label: 'm31a remote',
    value: 'Local keys · 256-bit',
    position: 'bottom-[10%] left-[4%]',
  },
];

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-background border-b border-border"
      aria-labelledby="hero-title"
    >
      {/* Upper Scene Band: calm left space for headline + code-glyph dependency astrolabe on the right */}
      <div className="relative pt-10 pb-8 md:pt-16 md:pb-12">
        {/* Code-glyph astrolabe canvas with soft edge fade */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
          }}
        >
          <HeroCartographyCanvas />
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Quiet release link, crisp headline, 1 primary + 1 secondary action */}
            <div className="lg:col-span-7 min-w-0 animate-entrance stagger-1">
              <Link
                href="/announcements"
                className="inline-flex items-center gap-2 text-xs font-mono text-foreground-muted hover:text-foreground transition-colors mb-6"
              >
                <span className="status-dot" aria-hidden="true" />
                <span className="text-foreground font-medium">M31A v{version}</span>
                <span className="text-foreground-subtle" aria-hidden="true">·</span>
                <span>TokenRouter, M31A Impact &amp; Native Binaries</span>
                <ArrowRight className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <h1
                id="hero-title"
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium tracking-tight text-foreground leading-[1.03] text-balance mb-5 max-w-2xl"
              >
                Terminal AI coding agent for real codebases
              </h1>

              <p className="text-base md:text-lg text-foreground-muted leading-relaxed max-w-xl mb-8 text-pretty">
                Map static dependency blast radius with M31A Impact, apply reviewed patches inside strict sandboxes, and steer local sessions from Telegram across NVIDIA NIM, Groq, OpenRouter, and TokenRouter.
              </p>

              {/* One primary action + one secondary action */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                <Link
                  href="/features"
                  className="btn btn-accent btn-lg w-full sm:w-auto"
                >
                  Get started
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg w-full sm:w-auto bg-surface/80"
                >
                  <GithubIcon className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-foreground-muted tabular-nums">
                    <Star className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    {repoMetrics?.stargazers_count?.toLocaleString() || '21'}
                  </span>
                </a>
                <QuickInstallPill command={siteConfig.installCommand} />
              </div>

              {/* Single quiet mono meta line */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-foreground-subtle font-mono">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Download className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  {downloadLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>MIT License</span>
                <span aria-hidden="true">·</span>
                <span>SEA Native &amp; Node.js 20+</span>
              </div>
            </div>

            {/* Right: Open orbital astrolabe zone with pinned telemetry coordinates on desktop */}
            <div
              className="hidden lg:block lg:col-span-5 relative h-[320px] pointer-events-none select-none"
              aria-hidden="true"
            >
              {TELEMETRY_PINS.map((pin) => (
                <div
                  key={pin.id}
                  className={`absolute ${pin.position} px-3 py-2 rounded-[8px] bg-surface/90 border border-border-strong text-xs font-mono`}
                >
                  <div className="flex items-center gap-1.5 text-foreground-subtle">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span>{pin.label}</span>
                  </div>
                  <div className="text-foreground font-medium mt-0.5 tabular-nums">
                    {pin.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Rising Interactive Workbench across the lower hero edge */}
      <div className="container relative z-10 pb-12 md:pb-16 animate-entrance stagger-2">
        <HeroDemonstration />
      </div>
    </section>
  );
}
