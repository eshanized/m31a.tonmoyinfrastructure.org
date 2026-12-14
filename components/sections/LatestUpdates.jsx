'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Tag, Calendar, ExternalLink, ArrowRight, Download } from 'lucide-react';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import { siteConfig } from '@/lib/site-config';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';

function formatAssetSize(bytes) {
  if (!bytes || typeof bytes !== 'number') return '—';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function classifyAsset(name) {
  if (name.includes('darwin-arm64')) return 'macOS Apple Silicon';
  if (name.includes('darwin-x64')) return 'macOS Intel';
  if (name.includes('win32') && name.endsWith('.msi')) return 'Windows x64 MSI Installer';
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
    if (name.endsWith('win32-x64.msi')) return 0;
    if (name.endsWith('darwin-arm64.dmg')) return 1;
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
    <section id="updates" className="w-full border-b border-border bg-background-soft">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="10"
          label="releases / binaries"
          title="Native installers and releases"
          description="Every tagged release publishes to npm, Chocolatey, and GitHub Releases with standalone OS-native installers (.msi, .exe, .dmg, .pkg, .deb, .rpm, Arch) plus SHA-256 checksums."
          action={
            <Link
              href="/changelog"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent transition-colors hover:text-accent-hover"
            >
              browse full changelog
              <ArrowRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          }
        />

        <Reveal className="mt-8 md:mt-10">
          <div className="grid grid-cols-1 overflow-hidden rounded-large border border-border lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 border-b border-border bg-surface p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent" size="sm" icon={Tag} className="tabular-nums">
                      {release.tag_name}
                    </Badge>
                    <Badge variant="success" size="sm">Latest release</Badge>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-foreground-subtle">
                    <Calendar className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                    {releaseDate}
                  </span>
                </div>

                <div className="line-clamp-6 whitespace-pre-line break-words text-[13px] leading-relaxed text-foreground-muted">
                  {release.body || 'CLI improvements, workflow updates, and stability enhancements.'}
                </div>
                <a
                  href={release.html_url || siteConfig.links.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-foreground-subtle transition-colors hover:text-accent"
                >
                  read full release notes
                  <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <a
                  href={release.html_url || siteConfig.links.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  GitHub Releases
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <span className="font-mono text-[10px] text-foreground-subtle">
                  {String(assets.length).padStart(2, '0')} assets · sha-256
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col bg-background lg:col-span-7">
              <div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
                <span className="font-mono text-[10px] tabular-nums text-foreground">
                  binaries &amp; installers ({assets.length})
                </span>

                <div className="scrollbar-none flex flex-wrap items-center gap-0.5 rounded border border-border bg-surface-muted/50 p-0.5">
                  {PLATFORM_FILTERS.map((filter) => {
                    const isActive = platformFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setPlatformFilter(filter.id)}
                        aria-pressed={isActive}
                        className={`rounded-[3px] px-2 py-1 font-mono text-[10px] transition-colors ${
                          isActive
                            ? 'bg-foreground text-background'
                            : 'text-foreground-muted hover:bg-surface hover:text-foreground'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-1 divide-y divide-border">
                {visibleAssets.map((asset) => {
                  const href = asset.browser_download_url || release.html_url || siteConfig.links.releases;
                  return (
                    <a
                      key={asset.name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-surface sm:px-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-mono text-[11px] text-foreground transition-colors group-hover:text-accent">
                          {asset.name}
                        </div>
                        <div className="mt-0.5 text-[10px] text-foreground-subtle">
                          {classifyAsset(asset.name)}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-3 font-mono text-[10px] text-foreground-subtle">
                        <span className="tabular-nums">{formatAssetSize(asset.size)}</span>
                        <Download
                          className="h-3.5 w-3.5 transition-colors group-hover:text-accent"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
