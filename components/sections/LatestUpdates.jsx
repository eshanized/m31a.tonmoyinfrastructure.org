'use client';

import Link from 'next/link';
import { Tag, Calendar, ExternalLink, ArrowRight } from 'lucide-react';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import { siteConfig } from '@/lib/site-config';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

export default function LatestUpdates() {
  const { latestRelease: release } = useLiveMetrics();

  const releaseDate = release.published_at
    ? new Date(release.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'December 2026';

  return (
    <Section id="updates" spacing="default" background="soft">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Releases
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Continuous release cadence
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Every tagged release publishes to npm and GitHub Releases with OS-native installers, standalone SEA binaries, and SHA-256 verification checksums.
        </p>
      </div>

      <Card
        variant="default"
        className="p-5 md:p-8 bg-surface border border-border max-w-4xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="accent" size="sm" icon={Tag} className="tabular-nums">
                {release.tag_name}
              </Badge>
              <Badge variant="success" size="sm">
                Latest release
              </Badge>
            </div>
            <h3 className="font-display font-medium text-foreground">
              {release.name || release.tag_name}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-foreground-muted font-mono shrink-0 tabular-nums">
            <Calendar className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
            <span>{releaseDate}</span>
          </div>
        </div>

        <div className="py-5 text-sm text-foreground-muted leading-relaxed border-b border-border">
          <div className="whitespace-pre-line break-words">
            {release.body || 'CLI improvements, workflow updates, and stability enhancements.'}
          </div>
        </div>

        {release.assets && release.assets.length > 0 && (
          <div className="py-5 space-y-3 border-b border-border">
            <span className="text-sm font-medium text-foreground block">
              Published release assets ({release.assets.length})
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {release.assets.slice(0, 4).map((asset) => (
                <div
                  key={asset.name}
                  className="p-3 rounded-[8px] bg-surface-muted border border-border flex items-center justify-between gap-2 min-w-0"
                >
                  <span className="truncate text-foreground min-w-0">
                    {asset.name}
                  </span>
                  <span className="text-foreground-subtle shrink-0 tabular-nums">
                    {(asset.size / (1024 * 1024)).toFixed(1)} MB
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-5 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/changelog"
            className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
          >
            Browse full changelog
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <a
            href={release.html_url || siteConfig.links.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5"
          >
            View on GitHub Releases
            <ExternalLink className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </Card>
    </Section>
  );
}
