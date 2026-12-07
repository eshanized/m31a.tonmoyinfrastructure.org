'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';
import NavigationDropdown from './NavigationDropdown';
import MobileNavigation from './MobileNavigation';

export default function Navbar() {
  const { repoMetrics, version } = useLiveMetrics();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md transition-colors">
      <Container size="default" className="flex items-center justify-between h-16">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-visible:outline-none shrink-0"
          aria-label="M31A Homepage"
        >
          <Image
            src="/brand/m31a-logo.svg"
            alt="M31A Logo"
            width={24}
            height={24}
            className="w-6 h-6 object-contain shrink-0"
            priority
          />
          <span className="font-display font-medium text-base text-foreground leading-none tracking-tight">
            M31A
          </span>
          <span className="text-xs font-mono text-foreground-subtle tabular-nums">
            v{version}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main Navigation"
        >
          {siteConfig.navigation.map((item) => {
            if (item.children) {
              return (
                <NavigationDropdown
                  key={item.name}
                  label={item.name}
                  items={item.children}
                  href={item.href}
                />
              );
            }
            if (item.isExternal) {
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-normal text-foreground-muted hover:text-foreground transition-colors py-1"
                >
                  {item.name}
                </a>
              );
            }
            return (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-normal text-foreground-muted hover:text-foreground transition-colors py-1"
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub Repository with ${repoMetrics.stargazers_count} stars`}
            className="h-9 px-3 rounded-lg inline-flex items-center gap-2 border border-border hover:border-border-strong bg-surface hover:bg-surface-muted text-foreground-muted hover:text-foreground transition-colors text-xs font-mono tabular-nums"
          >
            <GithubIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <Star className="w-3.5 h-3.5 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
            <span>{repoMetrics.stargazers_count}</span>
          </a>

          <Button
            href="/features"
            variant="primary"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
          >
            Get started
          </Button>
        </div>

        {/* Mobile Navigation */}
        <MobileNavigation
          navigation={siteConfig.navigation}
          siteConfig={siteConfig}
          repoMetrics={repoMetrics}
        />
      </Container>
    </header>
  );
}
