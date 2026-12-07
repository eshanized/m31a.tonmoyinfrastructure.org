'use client';

import { ArrowRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import QuickInstallPill from '@/components/hero/QuickInstallPill';

export default function FinalCTA() {
  const { repoMetrics: metrics } = useLiveMetrics();

  return (
    <section
      id="cta"
      className="relative w-full overflow-hidden bg-[#06090e] text-[#edf3f8] pt-20 pb-28 md:pt-28 md:pb-36 border-t border-[#1e2938]"
    >
      {/* Monumental cropped architectural wordmark behind the closing horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 -bottom-6 md:-bottom-12 flex justify-center overflow-hidden"
      >
        <span className="font-display font-medium tracking-[-0.04em] leading-none text-[10rem] sm:text-[15rem] md:text-[21rem] text-[#101722] whitespace-nowrap">
          M31A
        </span>
      </div>

      <Container size="default" className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
        <p className="text-xs font-mono text-[#8ccf7e] mb-4 inline-flex items-center gap-2">
          <span className="status-dot" aria-hidden="true" />
          Open Source · MIT Licensed
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-[#edf3f8] leading-tight text-balance mb-4">
          Start an engineering session in seconds
        </h2>

        <p className="text-base text-[#99a9bd] max-w-xl leading-relaxed text-pretty mb-8">
          Run immediately with npx, install an OS-native package, or build from source — with static impact tracing and guardrails on every edit.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-6">
          <Button
            href="/getting-started"
            variant="accent"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            className="w-full sm:w-auto"
          >
            Get started
          </Button>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-lg inline-flex items-center justify-center gap-2 border border-[#1e2938] bg-[#0d131d] hover:border-[#304056] text-sm font-medium text-[#edf3f8] transition-colors w-full sm:w-auto"
          >
            <GithubIcon className="w-4 h-4" aria-hidden="true" />
            <span>GitHub</span>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-[#99a9bd] tabular-nums">
              <Star className="w-3.5 h-3.5 text-[#8ccf7e]" strokeWidth={1.5} aria-hidden="true" />
              {metrics.stargazers_count}
            </span>
          </a>
        </div>

        <QuickInstallPill command={siteConfig.installCommand} />
      </Container>
    </section>
  );
}
