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
    : 'November 2026';

  return (
    <Section id="updates" spacing="default" background="soft">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Releases
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Continuous release cadence.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          M31A publishes updates with new CLI features, model support, documentation, and security improvements.
        </p>
      </div>

      <Card
        variant="default"
        className="p-6 md:p-8 bg-surface border border-border max-w-4xl mx-auto animate-entrance stagger-2"
      >
        {/* Release Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="badge badge-accent badge-sm flex items-center gap-1.5 tabular-nums">
                <Tag className="w-3 h-3" aria-hidden="true" />
                {release.tag_name}
              </span>
              <span className="badge badge-success badge-sm">
                Latest Release
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-display font-medium text-foreground">
              {release.name || release.tag_name}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-foreground-muted font-mono shrink-0 tabular-nums">
            <Calendar className="w-3.5 h-3.5 text-foreground-subtle" aria-hidden="true" />
            <span>{releaseDate}</span>
          </div>
        </div>

        {/* Release Highlights */}
        <div className="py-5 space-y-3 text-sm text-foreground-muted leading-relaxed border-b border-border">
          <div className="font-sans whitespace-pre-line">
            {release.body || 'CLI improvements, workflow updates, and stability enhancements.'}
          </div>
        </div>

        {/* Release Assets List */}
        {release.assets && release.assets.length > 0 && (
          <div className="py-5 space-y-3 border-b border-border">
            <span className="text-sm font-medium text-foreground block">
              Published Release Assets ({release.assets.length})
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-mono">
              {release.assets.slice(0, 4).map((asset) => (
                <div
                  key={asset.name}
                  className="p-3 rounded bg-surface-muted border border-border flex items-center justify-between"
                >
                  <span className="truncate text-foreground max-w-[240px]">
                    {asset.name}
                  </span>
                  <span className="text-foreground-subtle text-xs shrink-0 ml-2 tabular-nums">
                    {(asset.size / (1024 * 1024)).toFixed(1)} MB
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/changelog"
            className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
          >
            Browse complete changelog history
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href={release.html_url || siteConfig.links.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5"
          >
            View on GitHub Releases
            <ExternalLink className="w-4 h-4 text-foreground-subtle" aria-hidden="true" />
          </a>
        </div>
      </Card>
    </Section>
  );
}