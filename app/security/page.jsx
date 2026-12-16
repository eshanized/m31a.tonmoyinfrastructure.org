import Link from 'next/link';
import { ShieldAlert, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import SecurityArchitecture from '@/components/demonstrations/SecurityArchitecture';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Security & Execution Controls',
  description: 'Review M31A workspace trust, four approval modes, policy rules, Windows AppContainer, macOS Seatbelt, and container sandboxing.',
  path: '/security',
  keywords: ['M31A security', 'AI coding agent permissions', 'coding agent sandbox', 'M31A approval modes'],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'M31A Security and Execution Controls',
  description: 'An overview of M31A workspace trust, approval modes, policies, sandbox options, and vulnerability reporting.',
  mainEntityOfPage: siteConfig.url + '/security',
  about: { '@type': 'SoftwareApplication', name: siteConfig.fullName, url: siteConfig.url },
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  publisher: { '@type': 'Organization', name: siteConfig.author.organization, url: 'https://tonmoyinfrastructure.org' },
};

const modes = [
  ['default', 'Default', 'Tool actions that require confirmation are presented for user approval. Conservative starting mode.'],
  ['auto_edit', 'Auto-Edit', 'File edits are applied automatically while shell and sensitive actions follow policy rules.'],
  ['plan', 'Plan', 'Read-only planning mode (including impact_analysis) for inspecting a task before implementation.'],
  ['yolo', 'YOLO', 'Automatically approves all tool calls. Use only inside isolated sandboxes when you accept unrestricted execution.'],
];

const controls = [
  ['Workspace trust', 'M31A asks whether a folder should be trusted before tools operate with workspace permissions. Use /permissions trust or --skip-trust for single sessions.'],
  ['Policy rules & hooks', 'TOML/JSON tool policies can allow, prompt for, or deny actions before execution. JSON lifecycle hooks run on agent and tool events.'],
  ['Execution isolation', 'Supports macOS Seatbelt (sandbox-exec), fail-closed Windows AppContainer with Firewall denial, and Docker, Podman, or LXC containers with persistent ~/.m31a/sandbox-runtime state.'],
  ['Web retrieval safeguards', 'Optional Lightpanda rendering for web_fetch invokes externally with --block-private-networks, --obey-robots, and telemetry disabled.'],
  ['Credential & remote isolation', 'Masks API key input in the TUI and uses OS keychain storage where available. With m31a remote, source code and LLM keys never leave your workstation.'],
];

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Security', href: '/security' },
]);

export default function SecurityPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />

      <PageHeader
        eyebrow="Security & Trust"
        title="Understand the boundaries before granting autonomy"
        description="M31A combines workspace trust, four approval modes, policy rules, and optional Seatbelt or container sandboxing. Model output never executes without passing your configured boundary."
        badges={
          <>
            <Badge variant="accent" size="sm">5 defense layers</Badge>
            <Badge variant="default" size="sm">Seatbelt · Docker · Podman · LXC</Badge>
          </>
        }
      />

      {/* Interactive 5-Layer Defense Explorer */}
      <section className="py-12 md:py-16 bg-surface border-b border-border">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-mono text-accent mb-2">Interactive gate explorer</p>
            <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground">
              Inspect every containment boundary
            </h2>
          </div>
          <SecurityArchitecture />
        </Container>
      </section>

      <div className="py-12 md:py-16">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-6">
              <p className="section-index mb-3"><b>01</b><span aria-hidden="true" className="text-border-strong">/</span><span>approval modes</span></p>
              <h2 className="text-2xl font-display font-medium text-foreground mb-5">Approval modes</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {modes.map(([flag, name, description]) => (
                  <article key={name} className="ticked lift rounded-large border border-border bg-surface p-5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-medium text-foreground">{name}</h3>
                      <code className="text-xs font-mono text-accent bg-accent-subtle px-2 py-0.5 rounded-[4px] border border-accent/20">
                        {flag}
                      </code>
                    </div>
                    <p className="text-sm text-foreground-muted leading-relaxed">{description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="lg:col-span-6">
              <p className="section-index mb-3"><b>02</b><span aria-hidden="true" className="text-border-strong">/</span><span>controls &amp; limits</span></p>
              <h2 className="text-2xl font-display font-medium text-foreground mb-5">Controls &amp; limits</h2>
              <div className="ticked rounded-large border border-border bg-surface divide-y divide-border overflow-hidden">
                {controls.map(([name, description]) => (
                  <article key={name} className="p-4 md:p-5 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-1" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-medium text-foreground">{name}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-foreground-muted leading-relaxed">{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className="panel-night ticked mt-12 rounded-large border p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] text-redline">
                <ShieldAlert className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>private disclosure</span>
              </div>
              <h2 className="text-xl md:text-2xl font-display font-medium text-foreground">Report a vulnerability</h2>
              <p className="text-sm text-foreground-muted leading-relaxed">
                Do not publish exploitable vulnerability details in a public issue. Use GitHub Security Advisories to report a suspected security issue privately, and redact credentials from any diagnostic logs.
              </p>
            </div>
            <a
              className="btn btn-accent btn-md shrink-0"
              href="https://github.com/eshanized/M31A/security/advisories/new"
              target="_blank"
              rel="noopener noreferrer"
            >
              Security advisory
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </section>

          <p className="mt-8 text-sm text-foreground-muted">
            For installation and initial provider configuration, see the{' '}
            <Link className="text-accent font-medium hover:underline" href="/getting-started">Getting Started guide</Link>.
            For full policy details, read the{' '}
            <a className="text-accent font-medium hover:underline" href={siteConfig.links.security} target="_blank" rel="noopener noreferrer">security reporting policy</a>.
          </p>
        </Container>
      </div>
    </div>
  );
}
