'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export default function ThemeToggle({ className = '', buttonClassName = '', showLabel = false }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState('system');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const storedTheme = localStorage.getItem('m31a-theme');
      if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system') {
        setTheme(storedTheme);
      } else {
        setTheme('system');
      }
    } catch {
      // Ignore blocked storage
    }
  }, []);

  const applyTheme = (newTheme) => {
    setTheme(newTheme);
    try {
      localStorage.setItem('m31a-theme', newTheme);
    } catch {
      // Ignore storage errors
    }

    const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = newTheme === 'dark' || (newTheme === 'system' && isSystemDark);

    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }

    window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: newTheme, isDark: shouldBeDark } }));
  };

  useEffect(() => {
    if (!mounted) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleMediaChange = (e) => {
      const current = localStorage.getItem('m31a-theme') || 'system';
      if (current === 'system') {
        if (e.matches) {
          document.documentElement.classList.add('dark');
          document.documentElement.style.colorScheme = 'dark';
        } else {
          document.documentElement.classList.remove('dark');
          document.documentElement.style.colorScheme = 'light';
        }
        window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: 'system', isDark: e.matches } }));
      }
    };

    const handleExternalThemeChange = (e) => {
      const nextTheme = e?.detail?.theme;
      if (nextTheme === 'light' || nextTheme === 'dark' || nextTheme === 'system') {
        setTheme(nextTheme);
      }
    };

    const handleStorageChange = (e) => {
      if (e.key === 'm31a-theme') {
        const nextTheme = e.newValue;
        if (nextTheme === 'light' || nextTheme === 'dark' || nextTheme === 'system') {
          setTheme(nextTheme);
        }
      }
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    window.addEventListener('theme-change', handleExternalThemeChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('theme-change', handleExternalThemeChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [mounted]);

  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const handleQuickToggle = () => {
    if (isDarkActive) {
      applyTheme('light');
    } else {
      applyTheme('dark');
    }
  };

  if (!mounted) {
    return (
      <div
        className={buttonClassName || `w-9 h-9 rounded-lg border border-border bg-surface-muted ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleQuickToggle}
        onContextMenu={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
        aria-label={`Current theme: ${theme}. Click to switch to ${isDarkActive ? 'light' : 'dark'} mode.`}
        title={`Theme: ${theme} (click to toggle, right-click for menu)`}
        className={
          buttonClassName ||
          'w-9 h-9 rounded-lg flex items-center justify-center bg-surface-muted hover:bg-surface border border-border hover:border-border-strong text-foreground-muted hover:text-foreground transition-colors'
        }
      >
        <span className="sr-only">Toggle theme</span>
        {isDarkActive ? (
          <Sun className="w-4 h-4" strokeWidth={1.5} />
        ) : (
          <Moon className="w-4 h-4" strokeWidth={1.5} />
        )}
      </button>

      {showLabel && (
        <span className="ml-2 text-xs font-medium text-foreground-muted capitalize">
          {theme} mode
        </span>
      )}

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-full mt-2 z-50 w-32 rounded-[10px] bg-surface border border-border-strong p-1 animate-fade-in flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                applyTheme('light');
                setIsOpen(false);
              }}
              className={`flex items-center gap-2 px-2 py-1.5 text-xs rounded-[6px] font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-accent-subtle text-accent'
                  : 'text-foreground-muted hover:text-foreground hover:bg-surface-muted'
              }`}
            >
              <Sun className="w-4 h-4" strokeWidth={1.5} />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => {
                applyTheme('dark');
                setIsOpen(false);
              }}
              className={`flex items-center gap-2 px-2 py-1.5 text-xs rounded-[6px] font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-accent-subtle text-accent'
                  : 'text-foreground-muted hover:text-foreground hover:bg-surface-muted'
              }`}
            >
              <Moon className="w-4 h-4" strokeWidth={1.5} />
              <span>Dark</span>
            </button>
            <button
              type="button"
              onClick={() => {
                applyTheme('system');
                setIsOpen(false);
              }}
              className={`flex items-center gap-2 px-2 py-1.5 text-xs rounded-[6px] font-medium transition-colors ${
                theme === 'system'
                  ? 'bg-accent-subtle text-accent'
                  : 'text-foreground-muted hover:text-foreground hover:bg-surface-muted'
              }`}
            >
              <Monitor className="w-4 h-4" strokeWidth={1.5} />
              <span>System</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
