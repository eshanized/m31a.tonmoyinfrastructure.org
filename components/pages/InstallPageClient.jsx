'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Terminal,
  AlertTriangle,
} from 'lucide-react';
import CodeBlock from '@/components/ui/CodeBlock';
import Badge from '@/components/ui/Badge';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import {
  GITHUB_LATEST_RELEASE_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  INSTALL_COMMANDS,
  INSTALL_ENDPOINTS,
  INSTALL_PLATFORMS,
  INSTALL_TROUBLESHOOTING,
  MIN_GLIBC_VERSION,
  MIN_NODE_VERSION,
  PLATFORM_SUPPORT_MATRIX,
} from '@/lib/install-config';
import { siteConfig } from '@/lib/site-config';

function detectClientPlatform() {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = `${navigator.userAgent} ${navigator.platform || ''}`.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac') || ua.includes('darwin')) return 'macos';
  return 'linux';
}

function CopyableCommand({ label, command, hint }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-[8px] border border-[#2d383c] bg-[#1b2225] overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[#2d383c] px-3.5 py-2 font-mono text-[11px] text-[#7f8d90]">
        <span className="truncate">{label}</span>
        {hint ? <span className="hidden shrink-0 text-[#aeb8b7] sm:inline">{hint}</span> : null}
      </div>
      <div className="flex items-center justify-between gap-3 px-3.5 py-3">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12px] text-[#e1e6e5] sm:text-[13px]">
          {command}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label} command`}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[6px] border border-[#415056] bg-[#121719] px-2.5 font-mono text-[11px] text-[#aeb8b7] transition-colors hover:border-[#8ccf7e] hover:text-[#8ccf7e]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#8ccf7e]" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-[#8ccf7e]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function InstallPageClient({ initialRelease }) {
  const { latestRelease, version } = useLiveMetrics();
  const activeRelease = latestRelease || initialRelease;
  const activeVersion = version || activeRelease?.tag_name?.replace(/^v/, '') || siteConfig.version;
  const [selectedId, setSelectedId] = useState('linux');

  useEffect(() => {
    setSelectedId(detectClientPlatform());
  }, []);

  const selected =
    INSTALL_PLATFORMS.find((item) => item.id === selectedId) || INSTALL_PLATFORMS[0];

  const checksumAsset = activeRelease?.assets?.find((a) => a?.name === 'SHA256SUMS.txt');

  return (
    <div className="space-y-12">
      {/* Primary platform selector & command console */}
      <section aria-labelledby="install-selector-heading">
        <div className="ticked overflow-hidden rounded-large border border-border grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Platform selector */}
          <div className="lg:col-span-5 lg:border-r lg:border-border bg-background divide-y divide-border">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-accent">01 · Select platform</span>
                <Badge variant="default" size="sm">v{activeVersion}</Badge>
              </div>
              <h2 id="install-selector-heading" className="font-display text-xl font-medium text-foreground">
                One command, verified install
              </h2>
              <p className="text-sm leading-relaxed text-foreground-muted">
                Install M31A directly from official scripts hosted on this domain — no manual archive lookup, architecture guessing, or preinstalled Node.js required.
              </p>

              <div
                className="grid grid-cols-2 gap-2 pt-1 sm:grid-cols-4 lg:grid-cols-2"
                role="group"
                aria-label="Select installation platform"
              >
                {INSTALL_PLATFORMS.map((platform) => {
                  const isActive = platform.id === selected.id;
                  return (
                    <button
                      key={platform.id}
                      type="button"
                      onClick={() => setSelectedId(platform.id)}
                      aria-pressed={isActive}
                      className={`rounded-[6px] border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-primary bg-primary text-[rgb(var(--primary-foreground))]'
                          : 'border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground'
                      }`}
                    >
                      {platform.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 space-y-3 text-xs">
              <div className="font-mono text-foreground-subtle">{selected.runtime}</div>
              <p className="leading-relaxed text-foreground-muted">{selected.summary}</p>
              <dl className="grid grid-cols-1 gap-2 pt-1 text-[11px]">
                <div className="flex flex-col gap-0.5 rounded-[6px] border border-border bg-surface px-3 py-2">
                  <dt className="font-mono text-foreground-subtle">Architectures</dt>
                  <dd className="text-foreground">{selected.architectures}</dd>
                </div>
                <div className="flex flex-col gap-0.5 rounded-[6px] border border-border bg-surface px-3 py-2">
                  <dt className="font-mono text-foreground-subtle">Default location</dt>
                  <dd className="font-mono text-foreground break-all">{selected.defaultLocation}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Dark install console */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-[#2d383c] bg-[#121719] p-6 text-[#e1e6e5] sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-[#2d383c] pb-2.5 font-mono text-[11px] text-[#7f8d90]">
                <span className="inline-flex items-center gap-2 text-[#aeb8b7]">
                  <Terminal className="h-3.5 w-3.5 text-[#8ccf7e]" strokeWidth={1.5} aria-hidden="true" />
                  {selected.label} installer
                </span>
                <span>{selected.commandLabel}</span>
              </div>

              <CopyableCommand
                label={`Recommended · ${selected.commandLabel}`}
                command={selected.command}
                hint="SHA-256 verified"
              />

              {selected.secondaryCommand ? (
                <CopyableCommand
                  label={`Alternative · ${selected.secondaryCommandLabel}`}
                  command={selected.secondaryCommand}
                  hint="Bootstraps PowerShell"
                />
              ) : null}

              <div className="space-y-1.5 pt-1">
                <div className="font-mono text-[11px] text-[#8ccf7e]">
                  Download &amp; inspect before running
                </div>
                <CodeBlock
                  code={selected.inspectCommand}
                  language={selected.id === 'windows' ? 'powershell' : 'bash'}
                  filename={selected.inspectFilename}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2d383c] pt-4 text-[11px] font-mono text-[#aeb8b7]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#8ccf7e]" strokeWidth={1.5} aria-hidden="true" />
                HTTPS-only · SHA-256 verified before install
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={INSTALL_ENDPOINTS.sh}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ccf7e] hover:underline"
                >
                  install.sh
                </a>
                <a
                  href={INSTALL_ENDPOINTS.ps1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ccf7e] hover:underline"
                >
                  install.ps1
                </a>
                <a
                  href={INSTALL_ENDPOINTS.cmd}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ccf7e] hover:underline"
                >
                  install.cmd
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced options & alternatives */}
      <section aria-labelledby="advanced-options-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs text-accent">02 · Advanced options</p>
            <h2 id="advanced-options-heading" className="mt-1 font-display text-2xl font-medium text-foreground">
              Control versions, paths, and verification
            </h2>
          </div>
          <p className="max-w-md text-xs text-foreground-muted">
            Flags mirror across <code className="font-mono text-foreground">install.sh</code>,{' '}
            <code className="font-mono text-foreground">install.ps1</code>, and{' '}
            <code className="font-mono text-foreground">install.cmd</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-large border border-border bg-surface p-5 space-y-2">
            <h3 className="text-sm font-medium text-foreground">Pin a specific release</h3>
            <p className="text-xs text-foreground-muted">
              Install an exact stable tag instead of resolving the latest release. Prereleases require explicit opt-in (<code className="font-mono text-foreground">--allow-prerelease</code> / <code className="font-mono text-foreground">-AllowPrerelease</code>).
            </p>
            <CodeBlock
              code={selected.versionPinnedCommand(activeVersion)}
              language={selected.id === 'windows' ? 'powershell' : 'bash'}
              filename="pinned-version"
            />
          </div>

          <div className="rounded-large border border-border bg-surface p-5 space-y-2">
            <h3 className="text-sm font-medium text-foreground">Custom installation directory</h3>
            <p className="text-xs text-foreground-muted">
              Install into an isolated directory alongside an existing npm, Homebrew, Chocolatey, or OS package manager install.
            </p>
            <CodeBlock
              code={selected.customDirCommand}
              language={selected.id === 'windows' ? 'powershell' : 'bash'}
              filename="custom-dir"
            />
          </div>

          <div className="rounded-large border border-border bg-surface p-5 space-y-2">
            <h3 className="text-sm font-medium text-foreground">Dry-run &amp; non-interactive automation</h3>
            <p className="text-xs text-foreground-muted">
              Inspect platform detection, resolved artifact URLs, and existing ownership before writing anything to disk.
            </p>
            <CodeBlock
              code={`# Preview planned actions without installing\n${selected.dryRunCommand}\n\n# Non-interactive install\n${selected.nonInteractiveCommand}`}
              language={selected.id === 'windows' ? 'powershell' : 'bash'}
              filename="automation"
            />
          </div>

          <div className="rounded-large border border-border bg-surface p-5 space-y-2">
            <h3 className="text-sm font-medium text-foreground">Verify checksums &amp; npm alternative</h3>
            <p className="text-xs text-foreground-muted">
              Manually verify downloaded release artifacts against <code className="font-mono text-foreground">SHA256SUMS.txt</code>, or run via npm/npx on Node.js {MIN_NODE_VERSION}+.
            </p>
            <CodeBlock
              code={`# Verify downloaded release archive\n${selected.checksumCommand}\n\n# Or use npx / npm (requires Node.js >= ${MIN_NODE_VERSION})\n${INSTALL_COMMANDS.npx}\n${INSTALL_COMMANDS.npmGlobal}`}
              language={selected.id === 'windows' ? 'powershell' : 'bash'}
              filename="verify-and-npm"
            />
          </div>
        </div>

        <div className="rounded-large border border-border bg-surface-muted/50 p-4 text-xs leading-relaxed text-foreground-muted">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <strong className="text-foreground">Integrity verification vs. publisher provenance:</strong>{' '}
              Every installer downloads <code className="font-mono text-foreground">SHA256SUMS.txt</code> over HTTPS and verifies the exact SHA-256 digest before extracting or executing any file. Because <code className="font-mono text-foreground">SHA256SUMS.txt</code> is served from the same GitHub Release endpoint, it detects corrupted or truncated downloads rather than providing cryptographic publisher attestation (GPG / Sigstore attestations are not currently published for M31A releases).
            </div>
          </div>
        </div>
      </section>

      {/* Supported platforms & requirements */}
      <section aria-labelledby="requirements-heading" className="space-y-5">
        <div>
          <p className="font-mono text-xs text-accent">03 · Platform matrix &amp; requirements</p>
          <h2 id="requirements-heading" className="mt-1 font-display text-2xl font-medium text-foreground">
            Supported operating systems &amp; architectures
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground-muted">
            Native installers bundle Node.js, ripgrep, and companion assets. npm, npx, and source builds require Node.js <code className="font-mono text-foreground">&gt;={MIN_NODE_VERSION}</code>. Native Linux binaries require GNU <code className="font-mono text-foreground">glibc &gt;= {MIN_GLIBC_VERSION}</code>.
          </p>
        </div>

        <div className="overflow-x-auto rounded-large border border-border">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-surface-muted font-mono text-[11px] text-foreground-subtle">
                <th className="px-4 py-3 font-medium">Platform</th>
                <th className="px-4 py-3 font-medium">Target</th>
                <th className="px-4 py-3 font-medium">Published artifacts</th>
                <th className="px-4 py-3 font-medium">Requirements</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {PLATFORM_SUPPORT_MATRIX.map((row) => (
                <tr key={row.platform} className="hover:bg-surface/60">
                  <td className="px-4 py-3 font-medium text-foreground">{row.platform}</td>
                  <td className="px-4 py-3 font-mono text-foreground-muted">{row.target}</td>
                  <td className="px-4 py-3 text-foreground-muted">{row.artifacts}</td>
                  <td className="px-4 py-3 text-foreground-muted">{row.requirement}</td>
                  <td className="px-4 py-3">
                    <Badge variant={row.status === 'Supported' ? 'accent' : 'default'} size="sm">
                      {row.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Troubleshooting */}
      <section aria-labelledby="troubleshooting-heading" className="space-y-5">
        <div>
          <p className="font-mono text-xs text-accent">04 · Troubleshooting</p>
          <h2 id="troubleshooting-heading" className="mt-1 font-display text-2xl font-medium text-foreground">
            Common installation issues
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {INSTALL_TROUBLESHOOTING.map((item) => (
            <div key={item.title} className="rounded-large border border-border bg-surface p-5 space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
              </div>
              <p className="text-xs leading-relaxed text-foreground-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Release info & next steps */}
      <section aria-labelledby="release-info-heading" className="rounded-large border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-accent">05 · Release &amp; source links</p>
            <h2 id="release-info-heading" className="font-display text-xl font-medium text-foreground">
              Verify installed version: <code className="font-mono text-base text-accent">m31a --version</code>
            </h2>
            <p className="text-xs text-foreground-muted">
              Latest stable release detected: <strong className="font-mono text-foreground">v{activeVersion}</strong>. Manual downloads and <code className="font-mono text-foreground">SHA256SUMS.txt</code> are always available directly from GitHub Releases.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={activeRelease?.html_url || GITHUB_LATEST_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Latest release (v{activeVersion})</span>
            </a>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <span>All Releases</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
            {checksumAsset?.browser_download_url ? (
              <a
                href={checksumAsset.browser_download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-success" strokeWidth={1.5} aria-hidden="true" />
                <span>SHA256SUMS.txt</span>
              </a>
            ) : null}
          </div>
        </div>

        <nav className="mt-6 flex flex-wrap gap-6 border-t border-border pt-5 text-sm font-medium" aria-label="Related installation links">
          <Link href="/getting-started" className="inline-flex items-center gap-1.5 text-accent hover:underline">
            Getting started &amp; providers <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={siteConfig.links.installationGuide}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent hover:underline"
          >
            Installation documentation <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent hover:underline"
          >
            Source repository <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </section>
    </div>
  );
}
