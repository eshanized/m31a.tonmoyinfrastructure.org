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
    <div className="relative my-4 overflow-hidden rounded-large border border-[#37444a] bg-[#141b1e] text-[#dadada]">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-[#333e42] bg-[#232a2d] px-4 py-2 font-mono text-[11px] text-[#8b9799]">
          <span className="lowercase tracking-[0.04em]">{filename || language}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 p-1 text-[#8b9799] transition-colors hover:text-[#dadada]"
            title="Copy code"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#e57474]" strokeWidth={1.5} />
                <span className="text-[11px] text-[#e57474]">Copied</span>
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
      <pre className="overflow-x-auto whitespace-pre p-4 font-mono text-[13px] leading-relaxed text-[#dadada]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
