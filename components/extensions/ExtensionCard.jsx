'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, ExternalLink, Scale, Sparkles, User } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import CopyInstallCommand from '@/components/extensions/CopyInstallCommand';
import {
  buildInstallCommand,
  getExtensionCapabilities,
} from '@/lib/extensions-shared';

function formatDate(value) {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function ExtensionCard({ extension }) {
  const capabilities = getExtensionCapabilities(extension);
  const installCommand = buildInstallCommand(extension);
  const repositoryUrl = extension.repository || extension.url;
  const licenseLabel = extension.license || extension.licenseKey;
  const updatedLabel = formatDate(extension.lastUpdated);
  const developer = extension.author || extension.fullName?.split('/')[0] || extension.fullName;

  return (
    <Card
      as="article"
      variant="default"
      hover
      ticked
      className="lift p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0"
    >
      <div className="space-y-3 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Badge variant="default" size="sm" className="tabular-nums">
              v{extension.extensionVersion}
            </Badge>
            {extension.featured && (
              <Badge variant="accent" size="sm" icon={Sparkles}>
                Featured
              </Badge>
            )}
            <Badge
              variant={extension.maintenance === 'official' ? 'success' : 'outline'}
              size="sm"
            >
              {extension.maintenance === 'official' ? 'M31A Official' : 'Community'}
            </Badge>
          </div>
          {licenseLabel && (
            <span className="inline-flex items-center gap-1 text-xs font-mono text-foreground-subtle">
              <Scale className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{licenseLabel}</span>
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-display font-medium text-foreground leading-snug break-words">
            <Link
              href={`/extensions/${extension.slug}`}
              className="hover:text-accent transition-colors"
            >
              {extension.extensionName}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm text-foreground-muted leading-relaxed line-clamp-3">
            {extension.extensionDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground-subtle font-mono">
          {developer && (
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <User className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="truncate">{developer}</span>
            </span>
          )}
          {updatedLabel && (
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <CalendarDays className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Updated {updatedLabel}</span>
            </span>
          )}
        </div>

        {capabilities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {capabilities.map((cap) => (
              <Badge key={cap.id} variant="accent" size="sm">
                {cap.label}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3 pt-3 border-t border-border min-w-0">
        <CopyInstallCommand
          command={installCommand}
          extensionName={extension.extensionName}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link
            href={`/extensions/${extension.slug}`}
            className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
          >
            <span>Inspect extension</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          {repositoryUrl && (
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-foreground-muted hover:text-foreground transition-colors"
            >
              <span>Repository</span>
              <ExternalLink className="w-3 h-3 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
