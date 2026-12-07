'use client';

import {
  Bug,
  BookOpen,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

export default function CommunitySection() {
  const { repoMetrics: metrics } = useLiveMetrics();

  const channels = [
    {
      num: '01',
      title: 'GitHub Repository',
      description: 'Explore the TypeScript monorepo source, submit pull requests, and audit implementations.',
      icon: GithubIcon,
      link: siteConfig.links.github,
      action: `Star repository (${metrics.stargazers_count})`,
    },
    {
      num: '02',
      title: 'Issue Tracker',
      description: 'Report bugs, request CLI and runtime features, and track engineering tasks transparently.',
      icon: Bug,
      link: siteConfig.links.issues,
      action: `Open issues (${metrics.open_issues_count})`,
    },
    {
      num: '03',
      title: 'Contributing Guide',
      description: 'Instructions for npm workspace setup, building, testing, and preflight checks.',
      icon: BookOpen,
      link: siteConfig.links.contributing,
      action: 'Read CONTRIBUTING.md',
    },
    {
      num: '04',
      title: 'Security Policy',
      description: 'Private vulnerability reporting through GitHub Security Advisories.',
      icon: ShieldAlert,
      link: siteConfig.links.security,
      action: 'View security policy',
    },
  ];

  return (
    <section id="community" className="w-full bg-background border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16 border-b border-border flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-accent mb-3">
            10 · Open Source
          </p>
          <h2 className="font-display font-medium text-foreground text-balance">
            Built in public
          </h2>
        </div>
        <p className="text-sm sm:text-base text-foreground-muted leading-relaxed max-w-xl">
          M31A is an MIT-licensed open-source project created by Eshan Roy under Tonmoy Infrastructure &amp; Vision.
        </p>
      </div>

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
        {channels.map((chan) => {
          const Icon = chan.icon;
          return (
            <div
              key={chan.title}
              className="p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-foreground-subtle tabular-nums">{chan.num}</span>
                  <Icon className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-base font-medium text-foreground mb-2">
                  {chan.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {chan.description}
                </p>
              </div>

              <a
                href={chan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
              >
                <span className="tabular-nums">{chan.action}</span>
                <ExternalLink className="w-4 h-4 text-foreground-subtle shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
