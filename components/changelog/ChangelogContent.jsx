'use client';

import { Tag, Calendar, ExternalLink, Package } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

export default function ChangelogContent({ initialReleases, initialNpmVersion }) {
  const { releases, npmVersion, version } = useLiveMetrics({
    releases: initialReleases,
    npmVersion: initialNpmVersion,
  });

  const displayVersion = npmVersion || version;

  return (
    <div className="w-full bg-background py-12 md:py-16">
      <Container size="default">
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="default" size="sm">
              GitHub Releases sync
            </Badge>
            <Badge variant="accent" size="sm">
              npm m31a v{displayVersion}
            </Badge>
          </div>

          <h1 className="font-display font-medium text-foreground text-balance">
            M31A Changelog
          </h1>
          <p className="mt-4 text-base text-foreground-muted leading-relaxed text-pretty">
            Every release of the CLI, core runtime, M31A Impact engine, and OS-native installers, synchronized from GitHub Releases.
          </p>
        </div>

        <div className="space-y-6">
          {releases.map((rel) => (
            <Card
              key={rel.version || rel.tag_name}
              variant="default"
              className="p-5 sm:p-7 bg-surface border border-border"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="accent" size="sm" icon={Tag} className="tabular-nums">
                    {rel.version || rel.tag_name}
                  </Badge>
                  <h2 className="text-lg sm:text-xl font-medium text-foreground">
                    {rel.name || rel.title}
                  </h2>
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

              {rel.assets && rel.assets.length > 0 && (
                <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-foreground-subtle">
                  <div className="flex items-center gap-1.5 font-mono tabular-nums">
                    <Package className="w-4 h-4" strokeWidth={1.5} />
                    <span>{rel.assets.length} binary &amp; installer assets</span>
                  </div>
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
              )}
            </Card>
          ))}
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
  );
}
