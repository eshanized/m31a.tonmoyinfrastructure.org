'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, ExternalLink, ArrowRight, Star } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function MobileNavigation({ navigation, siteConfig, repoMetrics }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 p-0.5 rounded-[8px] bg-background-soft border border-border">
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Repository"
          className="h-8 px-2 rounded-[6px] inline-flex items-center gap-1 text-xs font-mono text-foreground-muted hover:text-foreground hover:bg-surface transition-colors tabular-nums"
        >
          <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <Star className="w-3 h-3 text-accent" strokeWidth={1.5} aria-hidden="true" />
          <span>{repoMetrics.stargazers_count}</span>
        </a>

        <span className="w-px h-4 bg-border" aria-hidden="true" />

        <ThemeToggle
          buttonClassName="w-8 h-8 rounded-[6px] flex items-center justify-center bg-transparent hover:bg-surface text-foreground-muted hover:text-foreground transition-colors"
        />
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-9 h-9 rounded-[8px] border border-border bg-background-soft hover:bg-surface flex items-center justify-center text-foreground hover:border-border-strong transition-colors"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {isOpen ? (
          <X className="w-4 h-4" strokeWidth={1.5} />
        ) : (
          <Menu className="w-4 h-4" strokeWidth={1.5} />
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-3 top-[72px] bottom-3 rounded-[12px] bg-surface z-50 flex flex-col p-5 overflow-y-auto border border-border animate-fade-in"
        >
          <nav className="flex flex-col divide-y divide-border flex-1" aria-label="Mobile menu links">
            {navigation.map((item, idx) => {
              const active =
                !item.isExternal &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              const indexLabel = `0${idx + 1}`;

              return (
                <div key={item.name} className="py-1">
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between min-h-[44px] text-base font-medium text-foreground hover:text-accent transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span aria-hidden="true" className="text-xs font-mono text-foreground-subtle tabular-nums">{indexLabel}</span>
                        <span>{item.name}</span>
                      </span>
                      <ExternalLink className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between min-h-[44px] text-base font-medium transition-colors ${
                        active ? 'text-accent' : 'text-foreground hover:text-accent'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span aria-hidden="true" className="text-xs font-mono text-foreground-subtle tabular-nums">{indexLabel}</span>
                        <span>{item.name}</span>
                        {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />}
                      </span>
                      <ChevronRight className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  )}

                  {item.children && (
                    <div className="mt-1 mb-2 pl-8 space-y-1 border-l border-border">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center min-h-[36px] text-sm text-foreground-muted hover:text-foreground"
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

          <div className="pt-4 mt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-foreground-muted">Appearance</span>
            <ThemeToggle showLabel />
          </div>

          <div className="pt-4 mt-4 border-t border-border flex flex-col gap-3">
            <Button
              href="/features"
              variant="accent"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              Get started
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
        </div>
      )}
    </div>
  );
}
