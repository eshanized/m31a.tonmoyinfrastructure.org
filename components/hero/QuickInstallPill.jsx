'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function QuickInstallPill({ command = siteConfig.installCommand, tone = 'default' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const night = tone === 'night';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group inline-flex h-10 max-w-full min-w-0 items-center gap-2.5 rounded-md border px-3 font-mono text-xs transition-colors ${
        night
          ? 'border-border-strong bg-surface-dark text-foreground hover:border-signal/60'
          : 'border-border bg-surface text-foreground hover:border-border-strong'
      }`}
      title="Click to copy install command"
      aria-label="Click to copy install command"
    >
      <span className={`shrink-0 ${night ? 'text-signal' : 'text-accent'}`} aria-hidden="true">
        $
      </span>
      <span className="truncate">{command}</span>
      <span
        className={`ml-1 inline-flex shrink-0 items-center gap-1 transition-colors ${
          night ? 'text-foreground-subtle group-hover:text-foreground' : 'text-foreground-subtle group-hover:text-foreground'
        }`}
      >
        {copied ? (
          <>
            <Check className={`h-3.5 w-3.5 ${night ? 'text-signal' : 'text-success'}`} strokeWidth={1.5} />
            <span className={`font-sans text-[11px] font-medium ${night ? 'text-signal' : 'text-success'}`}>
              copied
            </span>
          </>
        ) : (
          <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
        )}
      </span>
    </button>
  );
}
