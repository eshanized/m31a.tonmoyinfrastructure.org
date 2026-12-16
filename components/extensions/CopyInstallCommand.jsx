'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export default function CopyInstallCommand({
  command,
  extensionName,
  className = '',
}) {
  const [copied, setCopied] = useState(false);

  if (!command) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-[8px] bg-background-dark border border-border-dark px-3 py-2 text-xs font-mono text-foreground min-w-0 ${className}`}
    >
      <div className="flex items-center gap-2 min-w-0 overflow-x-auto">
        <Terminal className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
        <code className="whitespace-nowrap select-all text-foreground">{command}</code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          extensionName
            ? `Copy install command for ${extensionName}`
            : 'Copy install command'
        }
        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] bg-surface-dark border border-border-dark text-foreground-muted hover:text-foreground hover:border-border-strong transition-colors shrink-0"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-accent">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
