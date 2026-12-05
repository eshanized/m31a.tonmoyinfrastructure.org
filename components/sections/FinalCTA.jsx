'use client';

import { ArrowRight } from 'lucide-react';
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
        <span className="badge badge-accent badge-sm mb-5">
          <span className="status-dot" style={{ width: 6, height: 6, boxShadow: '0 0 0 2px #f5f7fa, 0 0 6px 2px #16a34a' }} />
          Open Source &amp; Sovereign
        </span>

        <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-foreground leading-tight text-balance mb-5">
          Your next engineering session starts here.
        </h2>

        <p className="text-sm md:text-base text-foreground-muted max-w-xl leading-relaxed text-balance mb-8">
          An agentic coding terminal powered by NVIDIA NIM, with guardrails that keep you in control of every change.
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
            Get Started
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
            Explore on GitHub
            <span className="ml-1.5 text-xs px-2 py-0.5 rounded bg-surface-muted text-foreground-muted font-mono border border-border tabular-nums">
              ★ {metrics.stargazers_count}
            </span>
          </Button>
        </div>

        <QuickInstallPill command={siteConfig.installCommand} />
      </Container>
    </section>
  );
}