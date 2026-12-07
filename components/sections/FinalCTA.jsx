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
    <section id="cta" className="relative w-full section section-spacious bg-background border-t border-border">
      <Container size="default" className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
        <p className="text-xs font-mono text-foreground-subtle mb-4 inline-flex items-center gap-2">
          <span className="status-dot" aria-hidden="true" />
          Open Source · MIT Licensed
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-foreground leading-tight text-balance mb-4">
          Start an engineering session in seconds
        </h2>

        <p className="text-base text-foreground-muted max-w-xl leading-relaxed text-pretty mb-8">
          Run immediately with npx, install an OS-native package, or build from source — with static impact tracing and guardrails on every edit.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-6">
          <Button
            href="/getting-started"
            variant="primary"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            className="w-full sm:w-auto"
          >
            Get started
          </Button>

          <Button
            href={siteConfig.links.github}
            variant="outline"
            size="lg"
            icon={GithubIcon}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <span>GitHub</span>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-foreground-muted tabular-nums">
              <Star className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              {metrics.stargazers_count}
            </span>
          </Button>
        </div>

        <QuickInstallPill command={siteConfig.installCommand} />
      </Container>
    </section>
  );
}
