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
    <div className="relative my-4 overflow-hidden rounded-large border border-[#2d383c] bg-[#121719] text-[#e1e6e5]">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-[#2d383c] bg-[#1b2225] px-4 py-2 font-mono text-[11px] text-[#7f8d90]">
          <span className="lowercase tracking-[0.04em]">{filename || language}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 p-1 text-[#7f8d90] transition-colors hover:text-[#e1e6e5]"
            title="Copy code"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#8ccf7e]" strokeWidth={1.5} />
                <span className="text-[11px] text-[#8ccf7e]">Copied</span>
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
      <pre className="overflow-x-auto whitespace-pre p-4 font-mono text-[13px] leading-relaxed text-[#e1e6e5]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
