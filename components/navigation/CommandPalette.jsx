'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Terminal,
  ArrowRight,
  Copy,
  Check,
  Sun,
  Moon,
  ExternalLink,
  Compass,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { INSTALL_COMMANDS } from '@/lib/install-config';

const COMMAND_ITEMS = [
  { id: 'route-home', group: 'Navigate', label: 'Overview', hint: '/', type: 'route', href: '/' },
  { id: 'route-install', group: 'Navigate', label: 'Install M31A', hint: '/install', type: 'route', href: '/install' },
  { id: 'route-features', group: 'Navigate', label: 'Features & Subsystems', hint: '/features', type: 'route', href: '/features' },
  { id: 'route-getting-started', group: 'Navigate', label: 'Getting Started & Installers', hint: '/getting-started', type: 'route', href: '/getting-started' },
  { id: 'route-architecture', group: 'Navigate', label: 'Architecture & Monorepo', hint: '/architecture', type: 'route', href: '/architecture' },
  { id: 'route-security', group: 'Navigate', label: 'Security & Sandboxing', hint: '/security', type: 'route', href: '/security' },
  { id: 'route-integrations', group: 'Navigate', label: 'Providers & Integrations', hint: '/integrations', type: 'route', href: '/integrations' },
  { id: 'route-use-cases', group: 'Navigate', label: 'Developer Workflows', hint: '/use-cases', type: 'route', href: '/use-cases' },
  { id: 'route-help', group: 'Navigate', label: 'Help & Adoption Guides', hint: '/help', type: 'route', href: '/help' },
  { id: 'route-telegram', group: 'Navigate', label: 'Telegram Remote Tutorial', hint: '/tutorials/telegram-remote-assistant', type: 'route', href: '/tutorials/telegram-remote-assistant' },
  { id: 'route-blog', group: 'Navigate', label: 'Engineering Journal', hint: '/blog', type: 'route', href: '/blog' },
  { id: 'route-changelog', group: 'Navigate', label: 'Changelog & Releases', hint: '/changelog', type: 'route', href: '/changelog' },
  { id: 'route-community', group: 'Navigate', label: 'Community Hub', hint: '/community', type: 'route', href: '/community' },
  { id: 'cmd-install-sh', group: 'CLI Snippets', label: 'Install on Linux, macOS, or WSL', hint: INSTALL_COMMANDS.unix, type: 'copy', value: INSTALL_COMMANDS.unix },
  { id: 'cmd-install-ps1', group: 'CLI Snippets', label: 'Install on Windows (PowerShell)', hint: INSTALL_COMMANDS.powershell, type: 'copy', value: INSTALL_COMMANDS.powershell },
  { id: 'cmd-npx', group: 'CLI Snippets', label: 'Run without installing', hint: INSTALL_COMMANDS.npx, type: 'copy', value: INSTALL_COMMANDS.npx },
  { id: 'cmd-npm', group: 'CLI Snippets', label: 'Install globally via npm', hint: INSTALL_COMMANDS.npmGlobal, type: 'copy', value: INSTALL_COMMANDS.npmGlobal },
  { id: 'cmd-choco', group: 'CLI Snippets', label: 'Install on Windows (Chocolatey)', hint: INSTALL_COMMANDS.choco, type: 'copy', value: INSTALL_COMMANDS.choco },
  { id: 'cmd-impact', group: 'CLI Snippets', label: 'Run M31A Impact analysis', hint: 'm31a "/impact explain"', type: 'copy', value: 'm31a "/impact explain"' },
  { id: 'cmd-remote', group: 'CLI Snippets', label: 'Connect Telegram Remote', hint: 'm31a remote connect', type: 'copy', value: 'm31a remote connect' },
  { id: 'act-theme', group: 'Actions', label: 'Toggle Light / Dark theme', hint: 'm31a-theme', type: 'theme' },
  { id: 'act-docs', group: 'Actions', label: 'Open Documentation Site', hint: 'eshanized.is-a.dev/M31A', type: 'external', href: siteConfig.links.docs },
  { id: 'act-github', group: 'Actions', label: 'Open GitHub Repository', hint: 'github.com/eshanized/M31A', type: 'external', href: siteConfig.links.github },
];

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ITEMS;
    return COMMAND_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  const executeItem = (item) => {
    if (!item) return;
    if (item.type === 'route') {
      onClose();
      router.push(item.href);
      return;
    }
    if (item.type === 'external') {
      onClose();
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.type === 'copy') {
      navigator.clipboard?.writeText(item.value);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId(null);
        onClose();
      }, 650);
      return;
    }
    if (item.type === 'theme') {
      const isDark = document.documentElement.classList.contains('dark');
      const next = isDark ? 'light' : 'dark';
      try {
        localStorage.setItem('m31a-theme', next);
      } catch {
        // ignore
      }
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
      }
      window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: next, isDark: next === 'dark' } }));
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, filtered, activeIndex]);

  if (!open) return null;

  return (
    <div
      className="cmd-palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="M31A Command Palette"
      onClick={onClose}
    >
      <div className="cmd-palette-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-border bg-surface-muted/50 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to route, copy CLI command, or run action..."
            aria-label="Command palette query"
            className="w-full bg-transparent font-mono text-xs text-foreground placeholder:text-foreground-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="keycap shrink-0 hover:text-foreground"
            aria-label="Close command palette"
          >
            esc
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-foreground-muted">
              No matching routes or commands for &quot;{query}&quot;
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isCopied = copiedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => executeItem(item)}
                    className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left transition-colors ${
                      isActive
                        ? 'bg-accent-subtle text-foreground'
                        : 'text-foreground-muted hover:bg-surface-muted/60 hover:text-foreground'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {item.type === 'copy' ? (
                        <Terminal className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-accent' : 'text-foreground-subtle'}`} strokeWidth={1.5} />
                      ) : item.type === 'theme' ? (
                        <Sun className={`h-3.5 w-3.5 shrink-0 dark:hidden ${isActive ? 'text-accent' : 'text-foreground-subtle'}`} strokeWidth={1.5} />
                      ) : item.type === 'external' ? (
                        <ExternalLink className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-accent' : 'text-foreground-subtle'}`} strokeWidth={1.5} />
                      ) : (
                        <Compass className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-accent' : 'text-foreground-subtle'}`} strokeWidth={1.5} />
                      )}
                      {item.type === 'theme' && (
                        <Moon className={`hidden h-3.5 w-3.5 shrink-0 dark:block ${isActive ? 'text-accent' : 'text-foreground-subtle'}`} strokeWidth={1.5} />
                      )}
                      <span className="truncate text-xs font-medium text-foreground">{item.label}</span>
                      <span className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[9px] text-foreground-subtle sm:inline">
                        {item.group}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-foreground-subtle">
                      <span className="max-w-[180px] truncate">{item.hint}</span>
                      {item.type === 'copy' ? (
                        isCopied ? (
                          <Check className="h-3.5 w-3.5 text-success" strokeWidth={1.5} />
                        ) : (
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                        )
                      ) : (
                        <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-background-soft px-4 py-2 font-mono text-[10px] text-foreground-subtle">
          <span className="inline-flex items-center gap-2">
            <span className="keycap">↑↓</span> select
            <span className="keycap">↵</span> run
          </span>
          <span>m31a · palette</span>
        </div>
      </div>
    </div>
  );
}
