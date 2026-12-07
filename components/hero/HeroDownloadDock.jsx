'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Terminal, Check, Copy, ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

function formatSize(bytes) {
  if (!bytes || typeof bytes !== 'number') return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function findAsset(assets, predicate) {
  if (!Array.isArray(assets)) return null;
  return assets.find((a) => a?.name && predicate(a.name)) || null;
}

function detectClientOS() {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = `${navigator.userAgent} ${navigator.platform || ''}`.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac') || ua.includes('darwin')) return 'macos';
  return 'linux';
}

export default function HeroDownloadDock() {
  const { latestRelease, version } = useLiveMetrics();
  const [selectedOS, setSelectedOS] = useState('windows');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedOS(detectClientOS());
  }, []);

  const assets = useMemo(() => latestRelease?.assets || [], [latestRelease]);
  const releaseUrl = latestRelease?.html_url || siteConfig.links.releases;

  const platforms = useMemo(() => {
    const winExe = findAsset(assets, (n) => n.endsWith('win32-x64.exe'));
    const winZip = findAsset(assets, (n) => n.endsWith('win32-x64.zip'));

    const macArmDmg = findAsset(assets, (n) => n.endsWith('darwin-arm64.dmg'));
    const macArmPkg = findAsset(assets, (n) => n.endsWith('darwin-arm64.pkg'));
    const macIntelDmg = findAsset(assets, (n) => n.endsWith('darwin-x64.dmg'));

    const linuxDeb = findAsset(assets, (n) => n.endsWith('amd64.deb'));
    const linuxRpm = findAsset(assets, (n) => n.endsWith('x86_64.rpm'));
    const linuxArch = findAsset(assets, (n) => n.endsWith('x86_64.pkg.tar.zst'));
    const linuxTar = findAsset(assets, (n) => n.endsWith('linux-x64.tar.gz'));

    const checksums = findAsset(assets, (n) => n === 'SHA256SUMS.txt');

    return {
      windows: {
        id: 'windows',
        label: 'Windows',
        primaryLabel: 'Download for Windows',
        primaryExt: '.exe (x64)',
        primaryAsset: winExe,
        variants: [
          { label: 'Windows .exe (x64)', asset: winExe },
          { label: 'Portable .zip (x64)', asset: winZip },
        ].filter((v) => v.asset),
      },
      macos: {
        id: 'macos',
        label: 'macOS',
        primaryLabel: 'Download for macOS',
        primaryExt: '.dmg (Apple Silicon)',
        primaryAsset: macArmDmg,
        variants: [
          { label: 'Apple Silicon .dmg', asset: macArmDmg },
          { label: 'Apple Silicon .pkg', asset: macArmPkg },
          { label: 'Intel x64 .dmg', asset: macIntelDmg },
        ].filter((v) => v.asset),
      },
      linux: {
        id: 'linux',
        label: 'Linux',
        primaryLabel: 'Download for Linux',
        primaryExt: '.deb (x86_64)',
        primaryAsset: linuxDeb,
        variants: [
          { label: 'Debian / Ubuntu .deb', asset: linuxDeb },
          { label: 'Fedora / RHEL .rpm', asset: linuxRpm },
          { label: 'Arch .pkg.tar.zst', asset: linuxArch },
          { label: 'Standalone .tar.gz', asset: linuxTar },
        ].filter((v) => v.asset),
      },
      checksums,
    };
  }, [assets]);

  const active = platforms[selectedOS] || platforms.linux;
  const primaryHref = active.primaryAsset?.browser_download_url || releaseUrl;

  const handleCopy = () => {
    navigator.clipboard?.writeText(siteConfig.installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Primary CTA Row: Direct OS Binary Download + Get Started + Quick npx copy */}
      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-accent btn-lg justify-between sm:justify-center whitespace-nowrap"
        >
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{active.primaryLabel}</span>
          </span>
          <span className="text-xs font-mono opacity-85 tabular-nums whitespace-nowrap">
            {active.primaryExt}
            {active.primaryAsset?.size && (
              <span className="hidden sm:inline"> · {formatSize(active.primaryAsset.size)}</span>
            )}
          </span>
        </a>

        <Link
          href="/features"
          className="btn btn-outline btn-lg bg-surface/85 backdrop-blur-sm"
        >
          <span>Get started</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={handleCopy}
          className="h-11 px-4 rounded-lg inline-flex items-center justify-between sm:justify-center gap-2.5 text-xs font-mono bg-surface/85 backdrop-blur-sm hover:bg-surface-muted border border-border hover:border-border-strong text-foreground transition-colors cursor-pointer"
          title="Click to copy install command"
          aria-label="Click to copy install command"
        >
          <span className="inline-flex items-center gap-2">
            <Terminal className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{siteConfig.installCommand}</span>
          </span>
          {copied ? (
            <span className="inline-flex items-center gap-1 text-success">
              <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Copied</span>
            </span>
          ) : (
            <Copy className="w-3.5 h-3.5 text-foreground-subtle" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Platform Switcher & Direct Binary Variants */}
      <div className="p-3 sm:p-4 rounded-[10px] border border-border bg-surface/85 backdrop-blur-sm max-w-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select operating system binaries">
            {['windows', 'macos', 'linux'].map((osKey) => {
              const os = platforms[osKey];
              const isSelected = selectedOS === osKey;
              return (
                <button
                  key={osKey}
                  type="button"
                  onClick={() => setSelectedOS(osKey)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded-[6px] text-xs font-medium transition-colors border ${
                    isSelected
                      ? 'bg-accent-subtle border-accent text-accent'
                      : 'bg-background-soft border-border text-foreground-muted hover:text-foreground hover:border-border-strong'
                  }`}
                >
                  {os.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-mono text-foreground-subtle tabular-nums">
            SEA Native v{version} · No Node.js required
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border">
          {active.variants.map((variant) => (
            <a
              key={variant.label}
              href={variant.asset.browser_download_url || releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-background border border-border hover:border-accent text-xs font-mono text-foreground hover:text-accent transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{variant.label}</span>
              {variant.asset.size && (
                <span className="text-foreground-subtle tabular-nums">
                  {formatSize(variant.asset.size)}
                </span>
              )}
            </a>
          ))}

          {platforms.checksums && (
            <a
              href={platforms.checksums.browser_download_url || releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] text-xs font-mono text-foreground-muted hover:text-foreground transition-colors ml-auto"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-success" strokeWidth={1.5} aria-hidden="true" />
              <span>SHA256SUMS</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
