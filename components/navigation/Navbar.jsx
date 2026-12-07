'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';
import NavigationDropdown from './NavigationDropdown';
import MobileNavigation from './MobileNavigation';

function isRouteActive(pathname, href) {
  if (!pathname || !href) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { repoMetrics, version } = useLiveMetrics();

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 lg:px-8 pt-2.5 pb-1 bg-gradient-to-b from-background/95 via-background/70 to-transparent pointer-events-none">
      <div className="relative max-w-[1440px] mx-auto pointer-events-auto px-3 sm:px-4 h-[54px] flex items-center justify-between gap-3">
        {/* Frosted dock backdrop isolated on a sibling layer so position:fixed mobile drawer escapes backdrop-filter containing block */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[12px] border border-border bg-surface/90 backdrop-blur-md transition-colors -z-10"
        />
        {/* Zone 1: Brand mark + release version tag */}
        <Link
          href="/"
          className="flex items-center gap-2.5 pr-2 group focus-visible:outline-none shrink-0"
          aria-label="M31A Homepage"
        >
          <Image
            src="/brand/m31a-logo.svg"
            alt="M31A Logo"
            width={22}
            height={22}
            className="w-[22px] h-[22px] object-contain shrink-0"
            priority
          />
          <span className="font-display font-medium text-[15px] text-foreground leading-none tracking-tight">
            M31A
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[5px] bg-background-soft border border-border text-[11px] font-mono text-foreground-muted tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
            v{version}
          </span>
        </Link>

        {/* Zone 2: Center segmented navigation track */}
        <nav
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-[9px] bg-background-soft/90 border border-border"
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
                  className="inline-flex items-center gap-1 px-3 h-8 rounded-[6px] text-[13px] font-normal text-foreground-muted hover:text-foreground hover:bg-surface/70 border border-transparent transition-colors whitespace-nowrap"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-3 h-3 text-foreground-subtle shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </a>
              );
            }

            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 h-8 rounded-[6px] text-[13px] transition-colors whitespace-nowrap border ${
                  active
                    ? 'bg-surface border-border-strong text-foreground font-medium'
                    : 'border-transparent font-normal text-foreground-muted hover:text-foreground hover:bg-surface/70'
                }`}
              >
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                )}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Right utility cluster + primary action */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-0.5 p-1 rounded-[9px] bg-background-soft/90 border border-border">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub Repository with ${repoMetrics.stargazers_count} stars`}
              className="h-8 px-2.5 rounded-[6px] inline-flex items-center gap-1.5 text-xs font-mono text-foreground-muted hover:text-foreground hover:bg-surface border border-transparent hover:border-border transition-colors tabular-nums"
            >
              <GithubIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <Star className="w-3 h-3 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{repoMetrics.stargazers_count}</span>
            </a>

            <span className="w-px h-4 bg-border mx-0.5" aria-hidden="true" />

            <ThemeToggle
              buttonClassName="w-8 h-8 rounded-[6px] flex items-center justify-center bg-transparent hover:bg-surface border border-transparent hover:border-border text-foreground-muted hover:text-foreground transition-colors"
            />
          </div>

          <Button
            href="/features"
            variant="accent"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
            className="h-10 rounded-[9px] px-3.5"
          >
            Get started
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center">
          <MobileNavigation
            navigation={siteConfig.navigation}
            siteConfig={siteConfig}
            repoMetrics={repoMetrics}
          />
        </div>
      </div>
    </header>
  );
}
