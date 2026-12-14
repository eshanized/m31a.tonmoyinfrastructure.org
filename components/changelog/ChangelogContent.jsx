'use client';

import { useState } from 'react';
import { Tag, Calendar, ExternalLink, Package, Download, ChevronDown } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

function formatAssetSize(bytes) {
  if (!bytes || typeof bytes !== 'number') return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ChangelogContent({ initialReleases, initialNpmVersion }) {
  const { releases, npmVersion, version } = useLiveMetrics({
    releases: initialReleases,
    npmVersion: initialNpmVersion,
  });
  const [expandedTag, setExpandedTag] = useState(null);

  const displayVersion = npmVersion || version;

  return (
    <div className="w-full bg-background">
      <PageHeader
        eyebrow="Release History · GitHub & npm"
        title="M31A Changelog"
        description="Every release of the CLI, core runtime, M31A Impact engine, and OS-native installers, synchronized from GitHub Releases."
        badges={
          <>
            <Badge variant="default" size="sm">GitHub Releases sync</Badge>
            <Badge variant="accent" size="sm" className="tabular-nums">npm m31a v{displayVersion}</Badge>
            <Badge variant="default" size="sm" className="tabular-nums">{releases.length} releases</Badge>
          </>
        }
        actions={
          <Button
            href={siteConfig.links.releases}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="md"
          >
            GitHub Releases
          </Button>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          {/* Timeline rail */}
          <div className="relative pl-6 sm:pl-8 border-l border-border space-y-8">
            {releases.map((rel, index) => {
              const tag = rel.version || rel.tag_name;
              const isExpanded = expandedTag === tag;
              const assets = Array.isArray(rel.assets) ? rel.assets : [];

              return (
                <div key={tag} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] sm:-left-[37px] top-6 w-2.5 h-2.5 rounded-full border-2 border-background ${
                      index === 0 ? 'bg-accent' : 'bg-border-strong'
                    }`}
                  />

                  <Card
                    variant="default"
                    ticked={index === 0}
                    className="p-5 sm:p-7 bg-surface border border-border"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge variant={index === 0 ? 'accent' : 'default'} size="sm" icon={Tag} className="tabular-nums">
                          {tag}
                        </Badge>
                        <h2 className="text-lg sm:text-xl font-display font-medium text-foreground">
                          {rel.name || rel.title}
                        </h2>
                        {index === 0 && (
                          <Badge variant="success" size="sm">Latest</Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-foreground-subtle font-mono tabular-nums">
                        <Calendar className="w-4 h-4" strokeWidth={1.5} />
                        <span>{rel.date}</span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-xs font-mono font-medium text-foreground-subtle mb-2">
                        Key changes &amp; highlights
                      </h3>
                      <ul className="space-y-1.5">
                        {(rel.highlights || []).map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-foreground-muted leading-relaxed break-words"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                            <span className="min-w-0">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {assets.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-border space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-foreground-subtle">
                          <button
                            type="button"
                            onClick={() => setExpandedTag(isExpanded ? null : tag)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 font-mono text-foreground-muted hover:text-foreground transition-colors tabular-nums"
                          >
                            <Package className="w-4 h-4 text-accent" strokeWidth={1.5} />
                            <span>{assets.length} binary &amp; installer assets</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                              strokeWidth={1.5}
                            />
                          </button>

                          <a
                            href={rel.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-accent hover:underline inline-flex items-center gap-1"
                          >
                            <span>View release on GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </a>
                        </div>

                        {isExpanded && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs font-mono pt-1">
                            {assets.map((asset) => (
                              <a
                                key={asset.name}
                                href={asset.browser_download_url || rel.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-large bg-surface-muted border border-border hover:border-accent/50 flex items-center justify-between gap-2 min-w-0 transition-colors"
                              >
                                <span className="truncate text-foreground min-w-0">{asset.name}</span>
                                <span className="inline-flex items-center gap-1.5 text-foreground-subtle shrink-0 tabular-nums">
                                  {formatAssetSize(asset.size)}
                                  <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-6 rounded-[14px] bg-surface-muted border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-medium text-foreground">
                Full release archive
              </h4>
              <p className="text-xs text-foreground-muted mt-1">
                Review commit diffs, SHA-256 checksums, and native installers on GitHub.
              </p>
            </div>
            <Button
              href={siteConfig.links.releases}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              GitHub Releases
            </Button>
          </div>
        </Container>
      </div>
    </div>
  );
}
