import Link from 'next/link';
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  FileText,
  Globe,
  KeyRound,
  Layers,
  Scale,
  ShieldAlert,
  Sparkles,
  Tag,
  User,
} from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import CodeBlock from '@/components/ui/CodeBlock';
import CopyInstallCommand from '@/components/extensions/CopyInstallCommand';
import {
  buildInstallCommand,
  getExtensionCapabilities,
} from '@/lib/extensions-shared';
import { siteConfig } from '@/lib/site-config';

function formatDate(value) {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function ExtensionDetailView({ extension }) {
  const capabilities = getExtensionCapabilities(extension);
  const installCommand = buildInstallCommand(extension);
  const updateCommand = `m31a extensions update ${extension.extensionName}`;
  const repositoryUrl = extension.repository || extension.url;
  const licenseLabel = extension.license || extension.licenseKey;
  const updatedLabel = formatDate(extension.lastUpdated);
  const developer = extension.author || extension.fullName?.split('/')[0] || extension.fullName;

  return (
    <div className="w-full bg-background">
      {/* Header Band */}
      <header className="relative w-full overflow-hidden bg-background-soft border-b border-border py-10 md:py-14">
        <svg aria-hidden="true" className="pointer-events-none absolute -right-20 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-foreground/10" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="150" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="230" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
          <circle cx="300" cy="300" r="288" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="300" x2="600" y2="300" stroke="currentColor" strokeWidth="1" />
          <line x1="300" y1="0" x2="300" y2="600" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="3" className="fill-accent" />
        </svg>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent via-accent/35 to-transparent" />
        <Container size="default" className="relative">
          <div className="max-w-4xl mx-auto space-y-5">
            <Link
              href="/extensions"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Back to Extensions Catalogue</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" size="sm" className="tabular-nums">
                v{extension.extensionVersion}
              </Badge>
              {extension.featured && (
                <Badge variant="accent" size="sm" icon={Sparkles}>
                  Featured
                </Badge>
              )}
              <Badge
                variant={extension.maintenance === 'official' ? 'success' : 'default'}
                size="sm"
              >
                {extension.maintenance === 'official' ? 'M31A Official' : 'Community'}
              </Badge>
              {licenseLabel && (
                <Badge variant="outline" size="sm" icon={Scale}>
                  {licenseLabel}
                </Badge>
              )}
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-medium text-foreground tracking-tight break-words">
                {extension.extensionName}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-foreground-muted leading-relaxed">
                {extension.extensionDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-foreground-subtle">
              {developer && (
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {extension.authorUrl ? (
                    <a
                      href={extension.authorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-accent underline decoration-border-strong underline-offset-4"
                    >
                      {developer}
                    </a>
                  ) : (
                    <span>{developer}</span>
                  )}
                </span>
              )}
              {updatedLabel && (
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <CalendarDays className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Updated {updatedLabel}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="text-foreground-muted">{extension.fullName}</span>
              </span>
            </div>
          </div>
        </Container>
      </header>

      <div className="py-10 md:py-14">
        <Container size="default">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Security Notice */}
            <Card
              variant="default"
              role="note"
              className="p-5 border-warning/40 bg-warning-subtle/20"
            >
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-warning shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-foreground">
                    Third-party extension security notice
                  </p>
                  <p className="text-foreground-muted leading-relaxed">
                    Catalogue inclusion validates extension metadata only and is not a security audit or endorsement. Inspect the repository source, MCP server commands, and hook scripts carefully before confirming installation in M31A.
                  </p>
                </div>
              </div>
            </Card>

            {/* Install & Update */}
            <section aria-labelledby="install-heading" className="ticked space-y-3 rounded-large border border-border bg-surface p-5 sm:p-6">
              <h2 id="install-heading" className="text-xl font-display font-medium text-foreground">
                Install with M31A
              </h2>
              <CopyInstallCommand
                command={installCommand}
                extensionName={extension.extensionName}
              />
              <CodeBlock
                code={`# Install via CLI (prompts for workspace trust & consent)\n${installCommand}\n\n# Or browse and install interactively inside the TUI\n/extensions explore\n\n# Update when a new version is released\n${updateCommand}`}
                language="bash"
                filename="install-extension.sh"
              />
            </section>

            {/* Metadata & Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card variant="default" className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <Layers className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Capabilities</span>
                </div>
                {capabilities.length > 0 ? (
                  <ul className="space-y-2.5">
                    {capabilities.map((cap) => (
                      <li key={cap.id} className="flex items-start justify-between gap-3 text-sm">
                        <Badge variant="accent" size="sm">{cap.label}</Badge>
                        <span className="text-foreground-muted text-right text-xs">{cap.description}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-foreground-muted">
                    Minimal manifest extension (no optional capability flags declared).
                  </p>
                )}

                {extension.tags?.length > 0 && (
                  <div className="pt-3 border-t border-border flex flex-wrap items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-foreground-subtle mr-1" strokeWidth={1.5} aria-hidden="true" />
                    {extension.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">{tag}</Badge>
                    ))}
                  </div>
                )}
              </Card>

              <Card variant="default" className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <FileText className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Package Details</span>
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-foreground-muted">Version</dt>
                    <dd className="font-mono text-foreground tabular-nums">v{extension.extensionVersion}</dd>
                  </div>
                  {extension.compatibility && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-foreground-muted">M31A Compatibility</dt>
                      <dd className="font-mono text-foreground">{extension.compatibility}</dd>
                    </div>
                  )}
                  {licenseLabel && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-foreground-muted">License</dt>
                      <dd className="font-mono text-foreground">{licenseLabel}</dd>
                    </div>
                  )}
                  {updatedLabel && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-foreground-muted">Last Updated</dt>
                      <dd className="font-mono text-foreground tabular-nums">{updatedLabel}</dd>
                    </div>
                  )}
                </dl>

                <div className="pt-3 border-t border-border flex flex-wrap gap-4 text-xs">
                  {repositoryUrl && (
                    <a
                      href={repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                    >
                      <span>Source repository</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  {extension.documentation && (
                    <a
                      href={extension.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-foreground-muted hover:text-foreground"
                    >
                      <FileText className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>Documentation</span>
                    </a>
                  )}
                  {extension.homepage && (
                    <a
                      href={extension.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-foreground-muted hover:text-foreground"
                    >
                      <Globe className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>Homepage</span>
                    </a>
                  )}
                </div>
              </Card>
            </div>

            {/* Configuration instructions (only when documented in registry) */}
            {extension.configuration?.length > 0 && (
              <Card variant="default" className="p-5 sm:p-6 space-y-3">
                <h2 className="text-lg font-display font-medium text-foreground">
                  Configuration
                </h2>
                <ul className="space-y-2 text-sm text-foreground-muted list-disc pl-5">
                  {extension.configuration.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Required environment variables (only when documented in registry) */}
            {extension.envVars?.length > 0 && (
              <Card variant="default" className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h2 className="text-lg font-display font-medium text-foreground">
                    Documented Environment Variables
                  </h2>
                </div>
                <p className="text-xs text-foreground-muted">
                  Configure extension settings safely via <code className="font-mono">m31a extensions config {extension.extensionName}</code>. Sensitive values are stored in the OS keychain; non-sensitive values are written to the extension&apos;s <code className="font-mono">.env</code> file.
                </p>
                <div className="divide-y divide-border border border-border rounded-[8px] overflow-hidden">
                  {extension.envVars.map((envVar) => (
                    <div key={envVar.name} className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="text-xs font-mono font-medium text-foreground">
                          {envVar.name}
                        </code>
                        {envVar.required && (
                          <Badge variant="accent" size="sm">Required</Badge>
                        )}
                        {envVar.sensitive && (
                          <Badge variant="warning" size="sm">Sensitive</Badge>
                        )}
                      </div>
                      {envVar.description && (
                        <p className="text-xs text-foreground-muted">{envVar.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-foreground-muted">
              <Link href="/extensions" className="text-accent font-medium hover:underline inline-flex items-center gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Browse all extensions</span>
              </Link>
              <a
                href={`${siteConfig.links.docs}docs/reference/extension-manifest`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground inline-flex items-center gap-1.5"
              >
                <span>M31A extension manifest reference</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
