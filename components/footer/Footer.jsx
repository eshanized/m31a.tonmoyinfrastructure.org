import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import Container from '@/components/ui/Container';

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
        { label: 'The Story Behind the Name', href: '/blog/the-story-behind-the-name-m31a' },
        { label: 'Engineering Journal', href: '/blog' },
        { label: 'Announcements', href: '/announcements' },
        { label: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Documentation',
      links: [
        { label: 'Official Docs', href: siteConfig.links.docs, external: true },
        { label: 'Quickstart Guide', href: `${siteConfig.links.docs}docs/getting-started/quickstart`, external: true },
        { label: 'Architecture Deep Dive', href: `${siteConfig.links.docs}docs/reference/architecture`, external: true },
        { label: 'CLI Reference', href: `${siteConfig.links.docs}docs/reference/cli`, external: true },
        { label: 'Security & Sandbox', href: siteConfig.links.security, external: true },
        { label: 'Contributing Guide', href: siteConfig.links.contributing, external: true },
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'GitHub Repository', href: siteConfig.links.github, external: true },
        { label: 'Releases & Assets', href: siteConfig.links.releases, external: true },
        { label: 'Issue Tracker', href: siteConfig.links.issues, external: true },
        { label: 'Discussions Hub', href: siteConfig.links.discussions, external: true },
        { label: 'Community Hub', href: '/community' },
      ],
    },
    {
      title: 'Ecosystem',
      links: [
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
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
          <div className="col-span-2 md:col-span-1 flex flex-col space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center rounded-md bg-surface border border-border">
                <Image
                  src="/brand/m31a-logo.svg"
                  alt="M31A Logo"
                  width={16}
                  height={16}
                  className="w-3.5 h-3.5 object-contain"
                />
              </div>
              <span className="font-display font-medium text-sm text-foreground tracking-tight">
                M31A
              </span>
            </Link>

            <p className="text-xs text-foreground-muted leading-relaxed">
              Open-source terminal coding agent and local code-intelligence tools, built by Eshan Roy and contributors.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="p-1.5 rounded-md bg-surface border border-border text-foreground-muted hover:text-foreground transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col space-y-2">
              <h3 className="badge badge-sm badge-default">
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
                        className="inline-flex items-center gap-1 text-xs text-foreground-muted hover:text-foreground transition-colors group"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3 text-foreground-subtle group-hover:text-foreground" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs text-foreground-muted hover:text-foreground transition-colors"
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

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground-subtle">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {currentYear} Tonmoy Infrastructure &amp; Vision. MIT Licensed.</span>
            <span>•</span>
            <span>Agentic Coding Terminal</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Engineered by</span>
            <a
              href="https://github.com/eshanized"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-muted hover:text-foreground font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span className="relative w-4 h-4 rounded-full overflow-hidden border border-border inline-block shrink-0 align-middle">
                <Image
                  src={siteConfig.author.avatar || 'https://avatars.githubusercontent.com/u/148610067?v=4'}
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