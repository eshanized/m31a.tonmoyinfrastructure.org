'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CodeBlock({ code, language = 'bash', filename }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-4 overflow-hidden rounded-large border border-border-dark bg-background-dark text-foreground">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-border-dark bg-[rgb(var(--surface-dark))] px-4 py-2 font-mono text-[11px] text-foreground-subtle">
          <span className="lowercase tracking-[0.04em]">{filename || language}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 p-1 text-foreground-subtle transition-colors hover:text-foreground"
            title="Copy code"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-signal" strokeWidth={1.5} />
                <span className="text-[11px] text-signal">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="text-[11px]">Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <pre className="overflow-x-auto whitespace-pre p-4 font-mono text-[13px] leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}
