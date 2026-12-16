'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, ArrowUpRight, ArrowRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function MobileNavigation({ navigation, siteConfig, repoMetrics }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="flex items-center gap-1 lg:hidden">
      <a
        href={siteConfig.links.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub repository"
        className="inline-flex h-8 items-center gap-1 px-1.5 font-mono text-[11px] tabular-nums text-foreground-muted transition-colors hover:text-foreground"
      >
        <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
        <Star className="h-3 w-3 text-accent" strokeWidth={1.5} aria-hidden="true" />
        <span>{repoMetrics.stargazers_count}</span>
      </a>

      <ThemeToggle
        buttonClassName="h-8 w-8 rounded-[4px] flex items-center justify-center text-foreground-muted hover:text-foreground hover:bg-surface-muted transition-colors"
      />

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-0.5 flex h-9 w-9 items-center justify-center rounded-[4px] border border-border text-foreground transition-colors hover:border-border-strong"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {isOpen ? (
          <X className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <Menu className="h-4 w-4" strokeWidth={1.5} />
        )}
      </button>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-x-0 bottom-0 top-[76px] z-50 flex flex-col overflow-y-auto border-t border-border bg-background px-5 pb-8 pt-4"
          >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="coordinate">navigation / m31a</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-accent">
              <span className="status-dot" aria-hidden="true" />
              all systems nominal
            </span>
          </div>

          <nav className="flex flex-1 flex-col divide-y divide-border" aria-label="Mobile menu links">
            {navigation.map((item, idx) => {
              const active =
                !item.isExternal &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <div key={item.name} className="py-0.5">
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex min-h-[52px] items-center justify-between text-foreground transition-colors hover:text-accent"
                    >
                      <span className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="font-mono text-[10px] tabular-nums text-foreground-subtle">
                          {indexLabel}
                        </span>
                        <span className="font-display text-[1.35rem] tracking-[-0.02em]">{item.name}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[52px] items-center justify-between transition-colors ${
                        active ? 'text-accent' : 'text-foreground hover:text-accent'
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="font-mono text-[10px] tabular-nums text-foreground-subtle">
                          {indexLabel}
                        </span>
                        <span className="font-display text-[1.35rem] tracking-[-0.02em]">{item.name}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  )}

                  {item.children && (
                    <div className="mb-2 mt-1 space-y-1 border-l border-border pl-8">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsOpen(false)}
                          className="flex min-h-[36px] items-center text-sm text-foreground-muted hover:text-foreground"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm text-foreground-muted">Appearance</span>
            <ThemeToggle showLabel />
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <Button
              href="/getting-started"
              variant="accent"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              Start building
            </Button>
            <Button
              href={siteConfig.links.github}
              variant="outline"
              size="lg"
              icon={GithubIcon}
              className="w-full"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
            >
              Star on GitHub ({repoMetrics.stargazers_count})
            </Button>
          </div>
        </div>,
          document.body,
        )}
    </div>
  );
}
