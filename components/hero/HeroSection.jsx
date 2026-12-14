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

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section
      id="hero"
      className="hero"
      aria-labelledby="hero-title"
    >
      <Starfield className="hero-starfield" density={1.15} />
      <div className="hero-ruler" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-0 pt-7 sm:px-8 md:pt-10 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/announcements"
            className="group inline-flex max-w-full items-center gap-2 rounded border border-border bg-surface/60 px-2.5 py-1.5 font-mono text-[11px] text-foreground-muted backdrop-blur-sm transition-colors hover:border-border-strong hover:text-foreground"
          >
            <span className="status-dot" aria-hidden="true" />
            <span className="text-foreground">v{version}</span>
            <span className="text-foreground-subtle" aria-hidden="true">/</span>
            <span className="truncate">TokenRouter · Impact · native binaries</span>
            <ArrowRight
              className="h-3 w-3 shrink-0 text-accent transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>

          <span className="coordinate hidden items-center gap-2 md:inline-flex">
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
            mubasshira 31 autonomous · dwg m31a-001
          </span>
        </div>

        <h1 id="hero-title" className="hero-title mt-8 max-w-[1150px] text-balance md:mt-10">
          Terminal AI coding agent
          <span className="block text-foreground-muted">
            that sees the whole <span className="text-accent">blast radius.</span>
          </span>
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-5">
            <p className="max-w-[33rem] text-[15px] leading-relaxed text-foreground-muted text-pretty sm:text-base">
              M31A charts every caller, transitive dependency, and test in your repository
              before it edits — then executes inside reviewable guardrails. In your terminal,
              headless in CI, or from Telegram across NVIDIA NIM, Groq, OpenRouter and
              TokenRouter.
            </p>

            <div className="mt-7">
              <HeroDownloadDock />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-foreground-subtle">
              <span className="inline-flex items-center gap-1.5 tabular-nums text-foreground-muted">
                <Download className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                {downloadLabel}
              </span>
              <span aria-hidden="true" className="text-border-strong">/</span>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 tabular-nums text-foreground-muted transition-colors hover:text-accent"
              >
                <GithubIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <Star className="h-3 w-3 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span>{repoMetrics?.stargazers_count?.toLocaleString() || '21'} stars</span>
              </a>
              <span aria-hidden="true" className="text-border-strong">/</span>
              <span>MIT · no telemetry</span>
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-7 lg:-mr-6 xl:-mr-10">
            <HeroScene />
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 py-3.5 font-mono text-[10px] text-foreground-subtle sm:mt-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-foreground-muted">providers</span>
            <span>nim</span>
            <span>groq</span>
            <span>openrouter</span>
            <span>tokenrouter</span>
            <span className="hidden sm:inline text-border-strong">/</span>
            <span className="hidden sm:inline">typeScript · ink · sea native</span>
          </div>
          <Link
            href="/architecture"
            className="inline-flex items-center gap-1 text-foreground-muted transition-colors hover:text-accent"
          >
            inspect the runtime
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
