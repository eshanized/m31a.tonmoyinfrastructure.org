'use client';

import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroWorkflowVisual from './HeroWorkflowVisual';
import QuickInstallPill from './QuickInstallPill';

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-background pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28"
      aria-labelledby="hero-title"
    >
      <div className="container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="w-full min-w-0 max-w-xl animate-entrance stagger-1 lg:col-span-5">
            <Link
              href="/announcements"
              className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-1.5 text-xs text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <span className="status-dot shrink-0" aria-hidden="true" />
              <span className="font-medium text-foreground">M31A v{version}</span>
              <span className="text-foreground-subtle" aria-hidden="true">·</span>
              <span>Latest announcements</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-foreground-subtle" aria-hidden="true" />
            </Link>

            <h1
              id="hero-title"
              className="mb-6 text-balance font-display text-[clamp(2.5rem,6.2vw,4.5rem)] font-medium leading-[1.04] tracking-tight text-foreground"
            >
              Agentic coding in your terminal.
            </h1>

            <p className="mb-8 max-w-xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg">
              M31A explores your codebase, proposes changes as visible patches, runs your tests, and saves checkpoints — so you stay in control of every edit.
            </p>

            <div className="mb-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link href="/features" className="btn btn-primary btn-lg w-full sm:w-auto">
                Get started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg w-full sm:w-auto"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                GitHub
              </Link>
            </div>

            <QuickInstallPill command={siteConfig.installCommand} />

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-foreground-subtle">
              <span className="inline-flex items-center gap-1.5">
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {downloadLabel}/mo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GithubIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {repoMetrics?.stargazers_count?.toLocaleString() || '—'} stars
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="status-dot shrink-0" aria-hidden="true" />
                Runtime ready
              </span>
            </div>
          </div>

          <div className="w-full min-w-0 animate-entrance stagger-2 lg:col-span-7" style={{ animationDelay: '120ms' }}>
            <HeroWorkflowVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
