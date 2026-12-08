import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import Container from '@/components/ui/Container';
import QuickInstallPill from '@/components/hero/QuickInstallPill';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerGroups = [
    {
      title: 'Product',
      links: [
        { label: 'Overview', href: '/' },
        { label: 'Features', href: '/features' },
        { label: 'Getting Started', href: '/getting-started' },
        { label: 'Developer Workflows', href: '/use-cases' },
        { label: 'Security & Execution Controls', href: '/security' },
        { label: 'Providers & Integrations', href: '/integrations' },
        { label: 'Architecture', href: '/architecture' },
        { label: 'About M31A', href: '/about' },
        { label: 'Engineering Journal', href: '/blog' },
        { label: 'Announcements', href: '/announcements' },
        { label: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Documentation',
      links: [
        { label: 'Official Docs', href: siteConfig.links.docs, external: true },
        { label: 'Installation Guide', href: siteConfig.links.installationGuide, external: true },
        { label: 'Quickstart Guide', href: `${siteConfig.links.docs}docs/getting-started/quickstart`, external: true },
        { label: 'M31A Impact Guide', href: siteConfig.links.impactGuide, external: true },
        { label: 'Telegram Remote Tutorial', href: '/tutorials/telegram-remote-assistant' },
        { label: 'CLI Reference', href: `${siteConfig.links.docs}docs/reference/cli`, external: true },
        { label: 'Security & Sandbox', href: siteConfig.links.security, external: true },
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'GitHub Repository', href: siteConfig.links.github, external: true },
        { label: 'Releases & Installers', href: siteConfig.links.releases, external: true },
        { label: 'Issue Tracker', href: siteConfig.links.issues, external: true },
        { label: 'Discussions', href: siteConfig.links.discussions, external: true },
        { label: 'Contributing Guide', href: siteConfig.links.contributing, external: true },
        { label: 'Community Hub', href: '/community' },
      ],
    },
    {
      title: 'Ecosystem',
      links: [
        { label: 'Extension Catalogue', href: '/extensions' },
        { label: 'Telegram Remote Docs', href: siteConfig.links.telegramGuide, external: true },
        { label: 'ACP & Editors', href: siteConfig.links.acpGuide, external: true },
        { label: 'NVIDIA NIM Catalog', href: siteConfig.links.nvidiaNim, external: true },
        { label: 'npm (m31a)', href: siteConfig.links.npm, external: true },
        { label: 'Roadmap', href: siteConfig.links.roadmap, external: true },
        { label: 'Tonmoy Infrastructure', href: 'https://tonmoyinfrastructure.org', external: true },
      ],
    },
  ];

  return (
    <footer className="w-full bg-background-soft border-t border-border mt-auto">
      <Container size="default" className="py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-10">
          <div className="col-span-2 flex flex-col gap-4 pr-0 lg:pr-6">
            <Link href="/" className="flex items-center gap-2.5 w-fit">
              <Image
                src="/brand/m31a-logo.svg"
                alt="M31A Logo"
                width={22}
                height={22}
                className="w-5.5 h-5.5 object-contain shrink-0"
              />
              <span className="font-display font-medium text-base text-foreground tracking-tight">
                M31A
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent">
                <span className="status-dot" aria-hidden="true" />
                MIT
              </span>
            </Link>

            <p className="text-sm text-foreground-muted leading-relaxed max-w-xs">
              Open-source terminal AI coding agent with M31A Impact static dependency analysis, multi-provider inference, History V2, and Telegram remote control.
            </p>

            <div className="pt-1">
              <QuickInstallPill command={siteConfig.installCommand} />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-foreground-muted hover:text-accent hover:border-border-strong transition-colors"
              >
                <GithubIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/feed.xml"
                className="h-9 px-3 rounded-lg bg-surface border border-border inline-flex items-center text-xs font-mono text-foreground-muted hover:text-accent hover:border-border-strong transition-colors"
              >
                RSS feed
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-xs font-mono font-medium text-foreground">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-foreground-muted hover:text-accent transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3 text-foreground-subtle shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs text-foreground-muted hover:text-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground-subtle">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>© {currentYear} Tonmoy Infrastructure &amp; Vision. MIT Licensed.</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">Terminal AI Coding Agent</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Built by</span>
            <a
              href="https://github.com/eshanized"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-muted hover:text-accent font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span className="relative w-5 h-5 rounded-full overflow-hidden border border-border inline-block shrink-0">
                <Image
                  src={siteConfig.author.avatar}
                  alt={siteConfig.author.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </span>
              <span>Eshan Roy</span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
