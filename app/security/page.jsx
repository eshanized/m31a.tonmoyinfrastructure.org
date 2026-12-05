import Link from 'next/link';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Security and Execution Controls',
  description: 'Understand M31A workspace trust, approval modes, policy rules, sandbox options, and responsible security reporting before running an AI coding agent.',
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
  ['Default', 'Tool actions that require confirmation are presented for user approval. This is the conservative starting mode.'],
  ['Auto-Edit', 'File edits are applied automatically. Review the exact permissions and policies configured for the workspace before using it.'],
  ['Plan', 'Read-only planning mode for inspecting a task and developing an approach before implementation.'],
  ['YOLO', 'Automatically approves all tool calls. Use only when you understand and accept the risk of unrestricted tool approval.'],
];

const controls = [
  ['Workspace trust', 'M31A asks whether a workspace should be trusted before tools operate with the workspace permissions. Do not trust repositories you do not understand.'],
  ['Policy rules', 'Tool and command policies can allow, prompt for, or deny actions. Use explicit restrictions for commands, paths, and operations that should not run unattended.'],
  ['Execution isolation', 'M31A supports platform-dependent sandbox options, including macOS Seatbelt profiles and container-based execution with Docker or Podman. Availability and isolation strength depend on the host and configuration.'],
  ['Credential handling', 'Provide provider credentials through environment variables or the supported interactive authentication flow. Do not paste secrets into prompts, commit them to source control, or include them in bug reports.'],
];

export default function SecurityPage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <JsonLd data={structuredData} />
      <Container size="default">
        <header className="max-w-3xl mb-12">
          <Badge variant="default" className="mb-3">Security &amp; Trust</Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground text-balance">Understand the boundaries before granting autonomy</h1>
          <p className="mt-5 text-base md:text-lg text-foreground-muted leading-relaxed">M31A combines workspace trust, approval modes, policy rules, and optional sandboxing. These controls reduce risk, but they do not make arbitrary code or untrusted repositories safe by themselves.</p>
        </header>
        <section className="max-w-4xl">
          <h2 className="text-2xl font-semibold text-foreground mb-5">Approval modes</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {modes.map(([name, description]) => (
              <article key={name} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="text-lg font-semibold text-foreground">{name}</h3>
                <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="max-w-4xl mt-12">
          <h2 className="text-2xl font-semibold text-foreground mb-5">Security controls and their limits</h2>
          <div className="space-y-5">
            {controls.map(([name, description]) => (
              <article key={name} className="border-b border-border pb-5">
                <h3 className="text-lg font-semibold text-foreground">{name}</h3>
                <p className="mt-2 text-sm md:text-base text-foreground-muted leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="max-w-4xl mt-12 rounded-xl border border-border bg-surface p-5 md:p-7">
          <h2 className="text-2xl font-semibold text-foreground">Report a vulnerability</h2>
          <p className="mt-3 text-sm md:text-base text-foreground-muted leading-relaxed">Do not publish exploitable vulnerability details in a public issue. Use GitHub Security Advisories to report a suspected security issue privately, and redact credentials and personal data from any diagnostic material.</p>
          <a className="inline-flex mt-4 text-sm font-medium text-foreground underline underline-offset-4" href="https://github.com/eshanized/M31A/security/advisories/new" target="_blank" rel="noopener noreferrer">Open a private security advisory</a>
        </section>
        <p className="max-w-4xl mt-8 text-sm text-foreground-muted">For installation and initial provider configuration, see the <Link className="underline underline-offset-4" href="/getting-started">Getting Started guide</Link>. For implementation details, read the <a className="underline underline-offset-4" href={siteConfig.links.github + '/blob/master/SECURITY.md'} target="_blank" rel="noopener noreferrer">security reporting policy</a>.</p>
      </Container>
    </div>
  );
}
