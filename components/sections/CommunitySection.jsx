'use client';

import Link from 'next/link';
import {
  Bug,
  BookOpen,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

export default function CommunitySection() {
  const { repoMetrics: metrics } = useLiveMetrics();

  const channels = [
    {
      title: 'GitHub Repository',
      description: 'Explore the TypeScript monorepo source, submit pull requests, and audit implementations.',
      icon: GithubIcon,
      link: siteConfig.links.github,
      action: `Star Repository ({metrics.stargazers_count})`,
      external: true,
    },
    {
      title: 'Issue Tracker',
      description: 'Report bugs, request CLI and runtime features, and track engineering tasks transparently.',
      icon: Bug,
      link: siteConfig.links.issues,
      action: `Open Issues (${metrics.open_issues_count})`,
      external: true,
    },
    {
      title: 'Contributing Guide',
      description: 'Instructions for npm workspace setup, building, testing, and preflight checks.',
      icon: BookOpen,
      link: 'https://github.com/eshanized/M31A/blob/master/CONTRIBUTING.md',
      action: 'Read CONTRIBUTING.md',
      external: true,
    },
    {
      title: 'Security Policy',
      description: 'Private vulnerability reporting through GitHub Security Advisories.',
      icon: ShieldAlert,
      link: siteConfig.links.security,
      action: 'View Security Policy',
      external: true,
    },
  ];

  return (
    <Section id="community" spacing="default" background="surface">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Open Source
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Built in public. Backed by community.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          M31A is an independent, MIT-licensed open-source project created by Eshan Roy under Tonmoy Infrastructure &amp; Vision.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-entrance stagger-2">
        {channels.map((chan, index) => {
          const Icon = chan.icon;
          return (
            <Card
              key={chan.title}
              variant="default"
              className="p-5 flex flex-col justify-between animate-entrance"
              style={{ animationDelay: `${120 + index * 40}ms` }}
            >
              <div>
                <div className="w-9 h-9 rounded-md bg-surface-muted border border-border flex items-center justify-center text-foreground-muted mb-4">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-medium text-foreground mb-2">
                  {chan.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed mb-4">
                  {chan.description}
                </p>
              </div>

              <Link
                href={chan.link}
                target={chan.external ? '_blank' : undefined}
                rel={chan.external ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
              >
                <span className="tabular-nums">{chan.action}</span>
                {chan.external ? (
                  <ExternalLink className="w-3.5 h-3.5 text-foreground-subtle" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </Link>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}