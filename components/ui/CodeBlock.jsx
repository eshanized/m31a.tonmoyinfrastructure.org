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
    <div className="relative my-4 rounded-[14px] bg-[#06090e] border border-[#1e2938] overflow-hidden text-[#edf3f8]">
      {(filename || language) && (
        <div className="flex items-center justify-between px-4 py-2 bg-[#0d131d] border-b border-[#1e2938] text-xs font-mono text-[#99a9bd]">
          <span>{filename || language}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 text-[#99a9bd] hover:text-[#edf3f8] transition-colors p-1"
            title="Copy code"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.5} />
                <span className="text-xs text-[#4cc38a]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-xs">Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <pre className="p-4 text-[13px] font-mono leading-relaxed overflow-x-auto whitespace-pre text-[#edf3f8]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
