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
      className={`flex items-center justify-between gap-2 rounded-[8px] bg-[#071426] border border-[#1e3a5f] px-3 py-2 text-xs font-mono text-[#e8f0ff] min-w-0 ${className}`}
    >
      <div className="flex items-center gap-2 min-w-0 overflow-x-auto">
        <Terminal className="w-3.5 h-3.5 text-[#e57474] shrink-0" strokeWidth={1.5} aria-hidden="true" />
        <code className="whitespace-nowrap select-all text-[#e8f0ff]">{command}</code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          extensionName
            ? `Copy install command for ${extensionName}`
            : 'Copy install command'
        }
        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] bg-[#0d2038] border border-[#1e3a5f] text-[#9fb3cc] hover:text-[#e8f0ff] hover:border-[#2b4d78] transition-colors shrink-0"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#e57474]" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-[#e57474]">Copied</span>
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
