'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Tag, Calendar, ExternalLink, ArrowRight, Download } from 'lucide-react';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import { siteConfig } from '@/lib/site-config';
import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

function formatAssetSize(bytes) {
  if (!bytes || typeof bytes !== 'number') return '—';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function classifyAsset(name) {
  if (name.includes('darwin-arm64')) return 'macOS Apple Silicon';
  if (name.includes('darwin-x64')) return 'macOS Intel';
  if (name.includes('win32')) return 'Windows x64';
  if (name.includes('amd64.deb') || name.includes('x86_64.rpm') || name.includes('x86_64.pkg.tar.zst') || name.includes('linux-x64')) {
    return 'Linux x86_64';
  }
  if (name.includes('arm64.deb') || name.includes('aarch64.rpm') || name.includes('linux-arm64')) {
    return 'Linux ARM64';
  }
  if (name === 'SHA256SUMS.txt') return 'Checksums';
  return 'npm / Bundle';
}

function getPlatformGroup(name) {
  if (name.includes('darwin')) return 'macos';
  if (name.includes('deb') || name.includes('rpm') || name.includes('pkg.tar.zst') || name.includes('linux')) {
    return 'linux';
  }
  if (name.includes('win32')) return 'windows';
  return 'other';
}

const PLATFORM_FILTERS = [
  { id: 'featured', label: 'Top installers' },
  { id: 'macos', label: 'macOS' },
  { id: 'linux', label: 'Linux' },
  { id: 'windows', label: 'Windows' },
  { id: 'all', label: 'All assets' },
];

export default function LatestUpdates() {
  const { latestRelease: release } = useLiveMetrics();
  const [platformFilter, setPlatformFilter] = useState('featured');

  const releaseDate = release.published_at
    ? new Date(release.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'December 2026';

  const assets = Array.isArray(release.assets) ? release.assets : [];
  const featuredOrder = (name) => {
    if (name.endsWith('darwin-arm64.dmg')) return 0;
    if (name.endsWith('win32-x64.exe')) return 1;
    if (name.endsWith('amd64.deb')) return 2;
    if (name.endsWith('x86_64.pkg.tar.zst')) return 3;
    if (name.endsWith('x86_64.rpm')) return 4;
    if (name === 'SHA256SUMS.txt') return 5;
    return 10;
  };
  const sortedAssets = [...assets].sort((a, b) => featuredOrder(a.name) - featuredOrder(b.name));

  const visibleAssets =
    platformFilter === 'featured'
      ? sortedAssets.slice(0, 6)
      : platformFilter === 'all'
        ? sortedAssets
        : sortedAssets.filter((a) => getPlatformGroup(a.name) === platformFilter || a.name === 'SHA256SUMS.txt');

  return (
    <Section id="updates" spacing="default" background="soft">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-accent mb-3">
          09 · Releases &amp; Binaries
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Native installers and releases
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Every tagged release publishes to npm and GitHub Releases with standalone OS-native installers for macOS, Linux, and Windows plus SHA-256 verification checksums.
        </p>
      </div>

      <Card
        variant="default"
        className="p-5 md:p-8 bg-surface border border-border"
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
          <div className="whitespace-pre-line break-words max-w-4xl">
            {release.body || 'CLI improvements, workflow updates, and stability enhancements.'}
          </div>
        </div>

        {assets.length > 0 && (
          <div className="py-5 space-y-4 border-b border-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-sm font-medium text-foreground tabular-nums">
                Binaries &amp; installers ({assets.length})
              </span>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-[8px] bg-surface-muted border border-border">
                {PLATFORM_FILTERS.map((filter) => {
                  const isActive = platformFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setPlatformFilter(filter.id)}
                      aria-pressed={isActive}
                      className={`px-2.5 py-1 rounded-[6px] text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-surface text-foreground border border-border'
                          : 'text-foreground-muted hover:text-foreground border border-transparent'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-mono">
              {visibleAssets.map((asset) => {
                const href = asset.browser_download_url || release.html_url || siteConfig.links.releases;
                return (
                  <a
                    key={asset.name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-[8px] bg-surface-muted border border-border hover:border-border-strong flex items-center justify-between gap-3 min-w-0 transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-foreground group-hover:text-accent transition-colors">
                        {asset.name}
                      </div>
                      <div className="text-foreground-subtle text-xs mt-0.5 font-sans">
                        {classifyAsset(asset.name)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-foreground-subtle">
                      <span className="tabular-nums">{formatAssetSize(asset.size)}</span>
                      <Download className="w-3.5 h-3.5 group-hover:text-foreground transition-colors" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  </a>
                );
              })}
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
