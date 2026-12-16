import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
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
        { label: 'Help & Guides', href: '/help' },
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
    <footer className="site-footer mt-auto w-full border-t border-border bg-background-soft">
      <Container size="default">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border py-3 font-mono text-[10px] text-foreground-subtle">
          <span className="inline-flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            m31a — mubasshira 31 autonomous
          </span>
          <span className="hidden sm:inline">terminal ai coding agent · mit licensed</span>
        </div>

        <div className="footer-manifesto">
          <span className="footer-manifesto__eyebrow">M31A / A BETTER WAY TO CHANGE SOFTWARE</span>
          <p>Understand<br /><span>before you act.</span></p>
          <span className="footer-manifesto__note">MAP THE DEPENDENCIES / KEEP THE HUMAN IN CONTROL / VERIFY THE RESULT</span>
        </div>

        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-7 md:py-16 lg:gap-10">
          <div className="col-span-2 flex flex-col gap-5 pr-0 lg:pr-10">
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <Image
                src="/brand/m31a-logo.svg"
                alt="M31A logo"
                width={24}
                height={24}
                className="h-[22px] w-[22px] shrink-0 object-contain"
              />
              <span className="font-display text-lg font-medium tracking-[-0.02em] text-foreground">
                M31A
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-accent">
                <span className="status-dot" aria-hidden="true" />
                mit
              </span>
            </Link>

            <p className="font-mono text-[11px] tracking-[0.04em] text-accent">{siteConfig.fullName}</p>

            <p className="max-w-xs text-sm leading-relaxed text-foreground-muted">
              Open-source terminal AI coding agent with M31A Impact, Engineering Workspace,
              7 inference providers, History V2 checkpoints, and Telegram remote control.
            </p>

            <div>
              <QuickInstallPill command={siteConfig.installCommand} />
            </div>

            <div className="flex items-center gap-2">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                className="flex h-8 w-8 items-center justify-center rounded border border-border text-foreground-muted transition-colors hover:border-border-strong hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/feed.xml"
                className="inline-flex h-8 items-center gap-1.5 rounded border border-border px-2.5 font-mono text-[10px] text-foreground-muted transition-colors hover:border-border-strong hover:text-accent"
              >
                RSS feed
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {footerGroups.map((group, index) => (
            <div key={group.title} className="flex min-w-0 flex-col gap-3">
              <h3 className="flex items-baseline gap-2 font-mono text-[10px] font-normal tracking-[0.04em] text-foreground-subtle">
                <span className="text-accent/70">{String(index + 1).padStart(2, '0')}</span>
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
                        className="group inline-flex items-start gap-1 text-xs leading-relaxed text-foreground-muted transition-colors hover:text-accent"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="mt-0.5 h-2.5 w-2.5 shrink-0 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs leading-relaxed text-foreground-muted transition-colors hover:text-accent"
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

        <div className="overflow-hidden" aria-hidden="true">
          <div className="outline-word translate-y-[16%] text-center font-display text-[clamp(4rem,11vw,9rem)] font-medium leading-[0.8] tracking-[-0.05em]">
            M31A
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-5 text-[11px] text-foreground-subtle sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span>© {currentYear} Tonmoy Infrastructure &amp; Vision</span>
            <span aria-hidden="true" className="text-border-strong">/</span>
            <span className="font-mono">MIT</span>
            <span aria-hidden="true" className="text-border-strong">/</span>
            <span className="font-mono">terminal AI coding agent</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Built by</span>
            <a
              href="https://github.com/eshanized"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-foreground-muted transition-colors hover:text-accent"
            >
              <span className="relative inline-block h-5 w-5 shrink-0 overflow-hidden rounded-full border border-border">
                <Image
                  src={siteConfig.author.avatar}
                  alt={siteConfig.author.name}
                  width={20}
                  height={20}
                  loading="lazy"
                  unoptimized
                  className="h-full w-full object-cover"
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
