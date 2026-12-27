'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Check, Copy, ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import { INSTALL_COMMANDS } from '@/lib/install-config';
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

export default function HeroDownloadDock({
  variant = 'default',
  selectedOS: controlledOS,
  onSelectOS,
} = {}) {
  const { latestRelease, version } = useLiveMetrics();
  const [internalOS, setInternalOS] = useState('windows');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const detected = detectClientOS();
    if (onSelectOS) {
      onSelectOS(detected);
    } else {
      setInternalOS(detected);
    }
  }, [onSelectOS]);

  const selectedOS = controlledOS ?? internalOS;
  const setSelectedOS = (osKey) => {
    if (onSelectOS) {
      onSelectOS(osKey);
    } else {
      setInternalOS(osKey);
    }
  };

  const assets = useMemo(() => latestRelease?.assets || [], [latestRelease]);
  const releaseUrl = latestRelease?.html_url || siteConfig.links.releases;

  const platforms = useMemo(() => {
    const winMsi = findAsset(assets, (n) => n.endsWith('win32-x64.msi'));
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
        primaryExt: winMsi ? '.msi · x64' : '.exe · x64',
        primaryAsset: winMsi || winExe,
        variants: [
          { label: 'Windows .msi (x64)', asset: winMsi },
          { label: 'Windows .exe (x64)', asset: winExe },
          { label: 'Portable .zip (x64)', asset: winZip },
        ].filter((v) => v.asset),
      },
      macos: {
        id: 'macos',
        label: 'macOS',
        primaryLabel: 'Download for macOS',
        primaryExt: '.dmg · arm64',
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
        primaryExt: '.deb · x86_64',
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

  const activeCliCommand =
    selectedOS === 'windows' ? INSTALL_COMMANDS.powershell : INSTALL_COMMANDS.unix;

  const secondaryHint =
    selectedOS === 'windows'
      ? 'or choco install m31a / npx m31a'
      : 'or npx m31a';

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeCliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (variant === 'rail') {
    return (
      <div className="space-y-3 font-mono text-[11px]">
        <div className="flex items-center justify-between gap-2">
          <span className="hero-tui-subtle">/install</span>
          <span className="hero-tui-subtle tabular-nums">v{version}</span>
        </div>

        {/* OS switcher group (preserved aria-label for E2E contract) */}
        <div
          className="grid grid-cols-3 gap-0.5 rounded-[4px] border p-0.5 hero-tui-border hero-tui-well"
          role="group"
          aria-label="Select operating system binaries"
        >
          {['windows', 'macos', 'linux'].map((osKey) => {
            const os = platforms[osKey];
            const isSelected = selectedOS === osKey;
            return (
              <button
                key={osKey}
                type="button"
                onClick={() => setSelectedOS(osKey)}
                aria-pressed={isSelected}
                className={`rounded-[3px] px-2 py-1 text-[10.5px] font-medium transition-colors ${
                  isSelected
                    ? 'hero-tui-tab-active'
                    : 'hero-tui-muted hover:text-[rgb(var(--tui-fg))]'
                }`}
              >
                {os.label}
              </button>
            );
          })}
        </div>

        {/* Primary binary download trigger */}
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-tui-dl-btn flex w-full items-center justify-between gap-2 rounded-[4px] px-2.5 py-2 transition-colors"
        >
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span className="truncate font-medium">{active.primaryLabel}</span>
          </span>
          <span className="shrink-0 text-[10px] opacity-75">{active.primaryExt.split(' · ')[0]}</span>
        </a>

        {/* Binary variant list */}
        <div className="divide-y hero-tui-divide border-y hero-tui-border">
          {active.variants.map((variantItem) => (
            <a
              key={variantItem.label}
              href={variantItem.asset.browser_download_url || releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 py-1.5 hero-tui-muted transition-colors hover:text-[rgb(var(--tui-fg))]"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <span className="hero-tui-accent shrink-0" aria-hidden="true">›</span>
                <span className="truncate">{variantItem.label}</span>
              </span>
              {variantItem.asset.size ? (
                <span className="shrink-0 text-[10px] hero-tui-subtle tabular-nums">
                  {formatSize(variantItem.asset.size)}
                </span>
              ) : null}
            </a>
          ))}

          {platforms.checksums ? (
            <a
              href={platforms.checksums.browser_download_url || releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 py-1.5 hero-tui-subtle transition-colors hover:text-[rgb(var(--tui-fg))]"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3 w-3 shrink-0 hero-tui-pass" strokeWidth={1.6} aria-hidden="true" />
                <span>SHA256SUMS</span>
              </span>
              <span className="text-[10px]">verify</span>
            </a>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5 text-[10.5px]">
          <span className="hero-tui-subtle truncate">{secondaryHint}</span>
          <Link href="/install" className="shrink-0 inline-flex items-center gap-1 hero-tui-link hover:underline">
            <span>All options</span>
            <ArrowRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[34rem] space-y-2.5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center">
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-accent btn-lg justify-between gap-3 whitespace-nowrap"
        >
          <span className="inline-flex items-center gap-2">
            <Download className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{active.primaryLabel}</span>
          </span>
          <span className="hidden font-mono text-[11px] opacity-80 min-[400px]:inline">{active.primaryExt}</span>
        </a>

        <Link href="/features" className="btn btn-outline btn-lg whitespace-nowrap">
          <span>Get started</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="flex h-9 w-full items-center justify-between gap-2 rounded-md border border-border bg-surface/70 px-3 font-mono text-[11px] text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
        title="Click to copy official install command"
        aria-label="Click to copy official install command"
      >
        <span className="inline-flex min-w-0 items-center gap-2">
          <span className="shrink-0 text-accent" aria-hidden="true">$</span>
          <span className="truncate">{activeCliCommand}</span>
        </span>
        {copied ? (
          <span className="inline-flex shrink-0 items-center gap-1 text-success">
            <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="font-sans text-[10px]">copied</span>
          </span>
        ) : (
          <Copy className="h-3.5 w-3.5 shrink-0 text-foreground-subtle" strokeWidth={1.5} />
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] text-foreground-subtle">
        <span>{secondaryHint}</span>
        <Link href="/install" className="inline-flex items-center gap-1 text-accent hover:underline">
          <span>All install options (WSL, CMD, inspect)</span>
          <ArrowRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      <div className="ticked rounded-md border border-border bg-surface/65 p-3 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5 rounded border border-border bg-background/60 p-0.5"
            role="group"
            aria-label="Select operating system binaries"
          >
            {['windows', 'macos', 'linux'].map((osKey) => {
              const os = platforms[osKey];
              const isSelected = selectedOS === osKey;
              return (
                <button
                  key={osKey}
                  type="button"
                  onClick={() => setSelectedOS(osKey)}
                  aria-pressed={isSelected}
                  className={`rounded-[3px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    isSelected
                      ? 'bg-primary text-[rgb(var(--primary-foreground))]'
                      : 'text-foreground-muted hover:bg-surface-muted hover:text-foreground'
                  }`}
                >
                  {os.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] text-foreground-subtle">
            sea native v{version} · cascadia mono nf
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-2">
          {active.variants.map((variant) => (
            <a
              key={variant.label}
              href={variant.asset.browser_download_url || releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 bg-surface px-2.5 py-2 font-mono text-[11px] text-foreground-muted transition-colors hover:bg-surface-muted hover:text-accent"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Download className="h-3 w-3 shrink-0 text-foreground-subtle transition-colors group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span className="truncate">{variant.label}</span>
              </span>
              {variant.asset.size ? (
                <span className="shrink-0 text-foreground-subtle tabular-nums">
                  {formatSize(variant.asset.size)}
                </span>
              ) : null}
            </a>
          ))}

          {platforms.checksums ? (
            <a
              href={platforms.checksums.browser_download_url || releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-surface px-2.5 py-2 font-mono text-[11px] text-foreground-subtle transition-colors hover:text-foreground"
            >
              <ShieldCheck className="h-3 w-3 text-success" strokeWidth={1.5} aria-hidden="true" />
              <span>SHA256SUMS</span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
