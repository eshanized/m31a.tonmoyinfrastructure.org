'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Search, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';
import NavigationDropdown from './NavigationDropdown';
import MobileNavigation from './MobileNavigation';
import CommandPalette from './CommandPalette';

function isRouteActive(pathname, href) {
  if (!pathname || !href) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { repoMetrics, version } = useLiveMetrics();
  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className="site-header sticky top-0 z-40 w-full px-3 pt-3 sm:px-5"
        data-scrolled={scrolled}
      >
        <div className="nav-shell mx-auto flex h-14 w-full max-w-[1360px] items-center justify-between gap-2 rounded-[5px] border border-border bg-surface/90 px-4 backdrop-blur-xl sm:px-5">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
            aria-label="M31A homepage"
          >
            <Image
              src="/brand/m31a-logo.svg"
              alt="M31A logo"
              width={24}
              height={24}
              className="h-[22px] w-[22px] shrink-0 object-contain"
              priority
            />
            <span className="flex flex-col items-start leading-none">
              <span className="font-display text-[19px] font-bold tracking-[-0.07em] text-foreground">M31A</span>
              <span className="mt-1 font-mono text-[8px] tracking-[0.14em] text-foreground-subtle">ENGINEERING SYSTEM</span>
            </span>
            <span className="hidden items-center gap-1.5 rounded-[4px] border border-border px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-foreground-subtle sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              v{version}
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main navigation">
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
                    className="nav-link"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              }

              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className="nav-link"
                  data-active={active}
                >
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              title="Command palette (Ctrl+K)"
              className="hidden h-8 items-center gap-1.5 rounded-full border border-border bg-background/70 px-2 font-mono text-[11px] text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground md:inline-flex"
            >
              <Search className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <span className="keycap border-border bg-surface px-1 text-[9px]">⌘K</span>
            </button>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository — ${repoMetrics.stargazers_count} stars`}
              className="hidden h-8 items-center gap-1.5 px-2 font-mono text-[11px] tabular-nums text-foreground-muted transition-colors hover:text-foreground xl:inline-flex"
            >
              <GithubIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <Star className="h-3 w-3 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <span>{repoMetrics.stargazers_count}</span>
            </a>

            <span className="mx-0.5 hidden h-4 w-px bg-border lg:block" aria-hidden="true" />

            <span className="hidden lg:inline-flex">
              <ThemeToggle
                buttonClassName="h-8 w-8 rounded-[6px] flex items-center justify-center text-foreground-muted hover:text-foreground hover:bg-surface-muted transition-colors"
              />
            </span>

            <Button
              href="/features"
              variant="accent"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              className="ml-1 hidden sm:inline-flex"
            >
              Get started
            </Button>

            <div className="flex lg:hidden">
              <MobileNavigation
                navigation={siteConfig.navigation}
                siteConfig={siteConfig}
                repoMetrics={repoMetrics}
              />
            </div>
          </div>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
