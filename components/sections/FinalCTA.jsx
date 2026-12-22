'use client';

import { ArrowRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import AmbientParticles from '@/components/fx/AmbientParticles';
import QuickInstallPill from '@/components/hero/QuickInstallPill';

export default function FinalCTA() {
  const { repoMetrics: metrics } = useLiveMetrics();

  return (
    <section
      id="cta"
      className="relative w-full overflow-hidden border-t border-border bg-background text-foreground"
    >
      <AmbientParticles className="pointer-events-none absolute inset-0 h-full w-full opacity-80" density={0.75} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 py-24 text-center sm:px-8 md:py-32 lg:px-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3.5 py-1 font-mono text-[11px] text-foreground-muted">
          M31A · MIT Open Source
        </p>

        <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground text-balance sm:text-5xl md:text-[3.75rem]">
          Experience M31A in your terminal
        </h2>

        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-[17px]">
          Run immediately with npx, install a native OS package, or build from source — with static
          impact tracing and guardrails on every edit.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="/getting-started"
            className="btn btn-lg btn-primary w-full sm:w-auto"
          >
            <span>Get started</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </a>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-lg btn-outline w-full sm:w-auto"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
            <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-foreground-muted">
              <Star className="h-3.5 w-3.5 text-warning" strokeWidth={1.6} aria-hidden="true" />
              {metrics.stargazers_count}
            </span>
          </a>
        </div>

        <div className="mt-6 flex justify-center">
          <QuickInstallPill command={siteConfig.installCommand} />
        </div>
      </div>
    </section>
  );
}
