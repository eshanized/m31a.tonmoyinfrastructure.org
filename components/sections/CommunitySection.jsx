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
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';

export default function CommunitySection() {
  const { repoMetrics: metrics } = useLiveMetrics();

  const channels = [
    {
      title: 'GitHub Repository',
      description: 'Explore the TypeScript monorepo source, submit pull requests, and audit implementations.',
      icon: GithubIcon,
      link: siteConfig.links.github,
      action: `Star repository (${metrics.stargazers_count})`,
    },
    {
      title: 'Issue Tracker',
      description: 'Report bugs, request CLI and runtime features, and track engineering tasks transparently.',
      icon: Bug,
      link: siteConfig.links.issues,
      action: `Open issues (${metrics.open_issues_count})`,
    },
    {
      title: 'Contributing Guide',
      description: 'Instructions for npm workspace setup, building, testing, and preflight checks.',
      icon: BookOpen,
      link: siteConfig.links.contributing,
      action: 'Read CONTRIBUTING.md',
    },
    {
      title: 'Security Policy',
      description: 'Private vulnerability reporting through GitHub Security Advisories.',
      icon: ShieldAlert,
      link: siteConfig.links.security,
      action: 'View security policy',
    },
  ];

  return (
    <Section id="community" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Open Source
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Built in public
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          M31A is an MIT-licensed open-source project created by Eshan Roy under Tonmoy Infrastructure &amp; Vision.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {channels.map((chan) => {
          const Icon = chan.icon;
          return (
            <Card
              key={chan.title}
              variant="default"
              className="p-5 flex flex-col justify-between"
            >
              <div>
                <Icon className="w-4 h-4 text-foreground-muted mb-3" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-base font-medium text-foreground mb-2">
                  {chan.title}
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed mb-4">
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
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
