'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronRight, ExternalLink, ArrowRight } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function MobileNavigation({ navigation, siteConfig, repoMetrics }) {
  const [isOpen, setIsOpen] = useState(false);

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
    <div className="lg:hidden flex items-center gap-2">
      <ThemeToggle />

      <a
        href={siteConfig.links.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Repository"
        className="w-9 h-9 rounded-lg border border-border bg-surface-muted flex items-center justify-center text-foreground-muted hover:text-foreground transition-colors"
      >
        <GithubIcon className="w-4 h-4" aria-hidden="true" />
      </a>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-9 h-9 rounded-lg border border-border bg-surface-muted flex items-center justify-center text-foreground hover:border-border-strong transition-colors"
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
          className="fixed inset-x-0 top-16 bottom-0 bg-background z-50 flex flex-col px-5 py-6 overflow-y-auto border-t border-border animate-fade-in"
        >
          <nav className="flex flex-col divide-y divide-border flex-1" aria-label="Mobile menu links">
            {navigation.map((item) => (
              <div key={item.name} className="py-1">
                {item.isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between min-h-[44px] text-base font-medium text-foreground hover:text-accent transition-colors"
                  >
                    <span>{item.name}</span>
                    <ExternalLink className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between min-h-[44px] text-base font-medium text-foreground hover:text-accent transition-colors"
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-4 h-4 text-foreground-subtle" strokeWidth={1.5} />
                  </Link>
                )}

                {item.children && (
                  <div className="mt-1 mb-2 pl-3 space-y-1 border-l border-border">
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
            ))}
          </nav>

          <div className="pt-4 mt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-foreground-muted">Appearance</span>
            <ThemeToggle showLabel />
          </div>

          <div className="pt-4 mt-4 border-t border-border flex flex-col gap-3 pb-4">
            <Button
              href="/features"
              variant="primary"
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
