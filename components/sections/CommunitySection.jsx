'use client';

import {
  Bug,
  BookOpen,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import Tilt from '@/components/fx/Tilt';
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
    <section id="community" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="11"
          label="open source / crew"
          title="Built in public"
          description="M31A is an MIT-licensed open-source project created by Eshan Roy under Tonmoy Infrastructure & Vision."
        />

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-large border border-border bg-border sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {channels.map((chan, index) => {
            const Icon = chan.icon;
            return (
              <Reveal key={chan.title} delay={index * 70} className="min-w-0 bg-background">
                <Tilt max={2} scale={1.006} className="h-full">
                  <div className="flex h-full flex-col justify-between gap-6 bg-surface p-5 transition-colors hover:bg-surface-muted/40 sm:p-6">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <span className="font-mono text-[10px] tabular-nums text-foreground-subtle">
                          {chan.num}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded border border-border text-accent">
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="text-sm font-medium text-foreground">{chan.title}</h3>
                      <p className="mt-2 text-[11px] leading-relaxed text-foreground-muted">
                        {chan.description}
                      </p>
                    </div>

                    <a
                      href={chan.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border-t border-border pt-3 text-[11px] font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      <span className="tabular-nums">{chan.action}</span>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 text-foreground-subtle"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
