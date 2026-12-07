'use client';

import { useState } from 'react';
import { Terminal, Check, Copy } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function QuickInstallPill({ command = siteConfig.installCommand }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group inline-flex max-w-full min-w-0 items-center gap-2.5 h-11 px-3.5 text-xs text-foreground-muted font-mono bg-surface hover:bg-surface-muted rounded-lg border border-border hover:border-border-strong transition-colors cursor-pointer select-none"
      title="Click to copy install command"
      aria-label="Click to copy install command"
    >
      <Terminal className="w-4 h-4 text-foreground-subtle shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span className="truncate text-foreground">{command}</span>
      <span className="text-foreground-subtle group-hover:text-foreground transition-colors shrink-0 inline-flex items-center gap-1">
        {copied ? (
          <>
            <Check className="w-4 h-4 text-success" strokeWidth={1.5} />
            <span className="font-sans font-medium text-success text-xs">Copied</span>
          </>
        ) : (
          <Copy className="w-4 h-4" strokeWidth={1.5} />
        )}
      </span>
    </button>
  );
}
