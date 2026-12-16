'use client';

import Image from 'next/image';
import {
  Bug,
  FileCode2,
  ShieldCheck,
  LifeBuoy,
  Quote,
  ExternalLink,
  Terminal,
} from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import CodeBlock from '@/components/ui/CodeBlock';
import PageHeader from '@/components/ui/PageHeader';

export default function CommunityContent({ initialMetrics }) {
  const { repoMetrics: metrics } = useLiveMetrics({ repoMetrics: initialMetrics });

  const resources = [
    {
      title: 'GitHub Repository',
      description: 'Explore the TypeScript monorepo source, submit pull requests, and audit implementations.',
      icon: GithubIcon,
      href: siteConfig.links.github,
      action: `Star on GitHub (${metrics.stargazers_count})`,
    },
    {
      title: 'Issue Tracker & Bug Reports',
      description: 'Report bugs, submit reproduction steps, or request enhancements for the CLI and core runtime.',
      icon: Bug,
      href: siteConfig.links.issues,
      action: `View issues (${metrics.open_issues_count})`,
    },
    {
      title: 'Contributing Guide',
      description: 'Local development setup, npm workspace commands, coding standards, and PR submission guidelines.',
      icon: FileCode2,
      href: siteConfig.links.contributing,
      action: 'Read CONTRIBUTING.md',
    },
    {
      title: 'Security Policy & Disclosures',
      description: 'How to report vulnerabilities privately through GitHub Security Advisories.',
      icon: ShieldCheck,
      href: siteConfig.links.security,
      action: 'View security policy',
    },
    {
      title: 'Community Support',
      description: 'Technical troubleshooting, environment verification commands, and diagnostic feedback.',
      icon: LifeBuoy,
      href: siteConfig.links.discussions,
      action: 'Visit Discussions',
    },
    {
      title: 'Official Documentation',
      description: 'Guides and reference for installation, M31A Impact, Telegram Remote, MCP, ACP, and architecture.',
      icon: Quote,
      href: siteConfig.links.docs,
      action: 'Open Documentation',
    },
  ];

  return (
    <div className="w-full bg-background">
      <PageHeader
        eyebrow="Open Source · MIT"
        title="Engineered openly for developers"
        description={`M31A is an MIT-licensed open-source project founded by ${siteConfig.author.name} under ${siteConfig.author.organization}.`}
        badges={
          <>
            <Badge variant="accent" size="sm" className="tabular-nums">{metrics.stargazers_count} stars</Badge>
            <Badge variant="default" size="sm" className="tabular-nums">{metrics.forks_count ?? 3} forks</Badge>
            <Badge variant="default" size="sm" className="tabular-nums">{metrics.open_issues_count} open issues</Badge>
          </>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((res, idx) => {
              const Icon = res.icon;
              return (
                <Card
                  key={res.title}
                  variant="default"
                  hover
                  className="lift relative overflow-hidden p-6 bg-surface border border-border flex flex-col justify-between"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[5rem] leading-none tracking-[-0.06em] text-foreground/[0.04]">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="relative">
                    <div className="mb-3 flex items-center justify-between">
                      <Icon className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      <span className="font-mono text-[10px] tabular-nums text-foreground-subtle">{String(idx + 1).padStart(2, '0')} / 06</span>
                    </div>
                    <h2 className="text-base font-medium text-foreground mb-2">
                      {res.title}
                    </h2>
                    <p className="text-sm text-foreground-muted leading-relaxed mb-4">
                      {res.description}
                    </p>
                  </div>

                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
                  >
                    <span className="tabular-nums">{res.action}</span>
                    <ExternalLink className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </Card>
              );
            })}
          </div>

          {/* Contributor preflight & development commands from README.md */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Card variant="default" className="lg:col-span-7 p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                <span className="text-sm font-medium text-foreground inline-flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  Contribute from source
                </span>
                <span className="text-xs font-mono text-foreground-subtle">Node.js 20+</span>
              </div>
              <p className="text-sm text-foreground-muted leading-relaxed">
                Clone the TypeScript monorepo and run the standard validation or full preflight suite before opening a pull request.
              </p>
              <CodeBlock
                code={`git clone https://github.com/eshanized/M31A.git && cd M31A\nnpm install\nnpm run build && npm run test && npm run lint && npm run typecheck\n# Full repository preflight:\nnpm run preflight`}
                language="bash"
                filename="contributing.sh"
              />
            </Card>

            <Card variant="terminal" ticked className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border bg-surface shrink-0">
                  <Image
                    src={siteConfig.author.avatar}
                    alt={siteConfig.author.name}
                    width={48}
                    height={48}
                    loading="lazy"
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] text-accent">maintainer</span>
                  <h3 className="text-base font-medium text-foreground">
                    {siteConfig.author.name}
                  </h3>
                  <p className="text-xs text-foreground-muted leading-relaxed">
                    {siteConfig.author.organization}. Released under the MIT license with transparent public roadmap and security advisories.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border-dark flex flex-wrap gap-3">
                <Button
                  href={siteConfig.links.github}
                  variant="accent"
                  size="md"
                  icon={GithubIcon}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contribute on GitHub
                </Button>
                <a
                  href={siteConfig.links.discussions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-accent"
                >
                  Discussions
                </a>
              </div>
            </Card>
          </div>
        </Container>
      </div>
    </div>
  );
}
