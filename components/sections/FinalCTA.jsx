'use client';

import { ArrowRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Starfield from '@/components/fx/Starfield';
import QuickInstallPill from '@/components/hero/QuickInstallPill';

export default function FinalCTA() {
  const { repoMetrics: metrics } = useLiveMetrics();

  return (
    <section
      id="cta"
      className="relative w-full overflow-hidden border-t border-[#2a2024] bg-[#0a0708] text-[#f5eeee]"
    >
      <Starfield className="absolute inset-0 h-full w-full opacity-80" warp density={1.05} theme="dark" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,116,116,0.08),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e57474]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-16 pt-20 text-center sm:px-8 md:pb-24 md:pt-28 lg:px-12">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] text-[#e57474]">
          <span className="h-1 w-1 rounded-full bg-[#e57474]" aria-hidden="true" />
          mission control · open source · mit
        </p>

        <h2 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#f5eeee] text-balance sm:text-5xl md:text-[4rem]">
          Start an engineering session in seconds
        </h2>

        <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-[#b3a3a3] sm:text-base">
          Run immediately with npx, install an OS-native package, or build from source — with static
          impact tracing and guardrails on every edit.
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
          <a
            href="/getting-started"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#e57474] px-5 text-sm font-medium text-[#1c0d0e] transition-colors hover:bg-[#f49a9a] sm:w-auto"
          >
            Get started
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </a>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#4a353d] bg-[#120d0f] px-5 text-sm font-medium text-[#f5eeee] transition-colors hover:border-[#6b4a52] sm:w-auto"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-[#b3a3a3]">
              <Star className="h-3.5 w-3.5 text-[#e57474]" strokeWidth={1.5} aria-hidden="true" />
              {metrics.stargazers_count}
            </span>
          </a>
        </div>

        <div className="mt-5 flex justify-center">
          <QuickInstallPill command={siteConfig.installCommand} tone="night" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10px] text-[#8d7b7b]">
          <span>ra 00h 42m · dec +41°</span>
          <span aria-hidden="true" className="text-[#4a353d]">/</span>
          <span>m31 / andromeda</span>
          <span aria-hidden="true" className="text-[#4a353d]">/</span>
          <span className="text-[#b3a3a3]">no telemetry</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative flex select-none justify-center overflow-hidden"
      >
        <span
          className="translate-y-[18%] whitespace-nowrap font-display text-[22vw] font-medium leading-[0.7] tracking-[-0.06em] text-transparent"
          style={{ WebkitTextStroke: '1px rgb(245 238 238 / 0.09)' }}
        >
          M31A
        </span>
      </div>
    </section>
  );
}
