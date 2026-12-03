'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Terminal,
  Eye,
  CheckCircle2,
  Play,
  GitBranch,
  Copy,
  Check,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

const DEMO_MODES = [
  {
    id: 'execution',
    name: 'Interactive TUI',
    icon: Play,
    subtitle: 'Trust, plan, patch, tests, and a checkpoint in one session',
  },
  {
    id: 'headless',
    name: 'Headless & JSON',
    icon: Terminal,
    subtitle: 'One-shot prompts with structured output for CI',
  },
  {
    id: 'isolation',
    name: 'Worktree & Sandbox',
    icon: GitBranch,
    subtitle: 'Isolated worktrees and container or Seatbelt boundaries',
  },
  {
    id: 'screenshot',
    name: 'Captured TUI',
    icon: Eye,
    subtitle: 'A real M31A Ink terminal session',
  },
];

export default function HeroDemonstration() {
  const { version } = useLiveMetrics();
  const [activeTab, setActiveTab] = useState('execution');
  const [copied, setCopied] = useState(false);
  const [isReasoningExpanded, setIsReasoningExpanded] = useState(false);

  const handleCopyCommand = (text) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto relative z-10 text-left animate-entrance stagger-2">
      <div className="terminal-window">
        <div className="terminal-titlebar">
          <div className="flex items-center gap-2">
            <span className="terminal-dot" />
            <span className="terminal-dot" />
            <span className="terminal-dot" />
            <span className="ml-2 text-xs font-mono text-gray-400 hidden sm:inline">
              m31a v{version} — TypeScript · Ink TUI
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#0b0d13] p-1 rounded-md border border-[#222838] overflow-x-auto max-w-full min-w-0 w-full sm:w-auto">
            {DEMO_MODES.map((mode) => {
              const Icon = mode.icon;
              const isActive = activeTab === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveTab(mode.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#1c2232] text-white'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                  aria-pressed={isActive}
                >
                  <Icon className="w-3.5 h-3.5 text-gray-400" />
                  <span>{mode.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 text-[11px]">
              <span className="status-dot" style={{ width: 6, height: 6, boxShadow: '0 0 0 2px #0d0f14, 0 0 6px 2px #34d399' }} />
              Runtime ready
            </span>
            <button
              type="button"
              onClick={() => handleCopyCommand(siteConfig.installCommand)}
              className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-gray-200 transition-colors p-1"
              title="Copy install command"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="font-mono text-[10px] hidden md:inline">
                {copied ? 'Copied' : 'Copy CLI'}
              </span>
            </button>
          </div>
        </div>

        <div className="terminal-content space-y-3.5">
          {activeTab === 'execution' && (
            <div className="space-y-3.5 animate-entrance stagger-1">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="terminal-prompt">$</span>
                <span className="text-gray-100">
                  m31a "Add a health endpoint and run the tests"
                </span>
                <span className="terminal-cursor">_</span>
              </div>

              <div className="flex items-center justify-between text-xs py-2 px-3 rounded bg-[#121622] border border-[#222838] text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    nvidia/nemotron-3-ultra-550b-a55b
                  </span>
                  <span>|</span>
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Mode: default
                  </span>
                </div>
                <span className="text-gray-500 hidden sm:inline tabular-nums">Session: #02402e19</span>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsReasoningExpanded((prev) => !prev)}
                onKeyDown={(e) => e.key === 'Enter' && setIsReasoningExpanded((prev) => !prev)}
                className="p-3 rounded bg-[#121622] border border-[#222838] space-y-1.5 cursor-pointer hover:border-[#2f3950] transition-colors"
                title="Click to toggle plan details"
              >
                <div className="text-xs font-medium text-gray-300 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span>[PLAN] Proposed steps</span>
                    <span className="text-[10px] text-gray-500">
                      ({isReasoningExpanded ? 'fold' : 'expand'})
                    </span>
                  </span>
                  <span className="text-[10px] bg-[#1a2030] text-gray-300 px-1.5 py-0.5 rounded border border-[#2b354c] tabular-nums">
                    3 steps
                  </span>
                </div>
                <p className="text-xs text-gray-400">
                  Inspect route registration, add a /health handler, then run the test suite.
                </p>
                {isReasoningExpanded && (
                  <div className="pt-2 text-xs text-gray-300 border-t border-[#222838] space-y-1 font-mono">
                    <div>1. Read M31A.md and the existing router module.</div>
                    <div>2. Apply a patch adding GET /health with a JSON response.</div>
                    <div>3. Run npm test and report the result with a checkpoint.</div>
                  </div>
                )}
              </div>

              <div className="rounded bg-[#121622] border border-[#222838] p-3 space-y-2">
                <div className="flex items-center justify-between text-xs border-b border-[#222838] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Tool:</span>
                    <span className="text-white font-medium">apply_patch</span>
                  </div>
                  <span className="text-emerald-400 text-[11px] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Approved (default mode)
                  </span>
                </div>

                <div className="font-mono text-xs bg-[#0b0d13] p-2.5 rounded border border-[#1d2332] space-y-0.5 text-gray-300">
                  <div className="text-gray-500">*** Update File: src/routes/health.ts</div>
                  <div className="text-gray-500">@@ -12,4 +12,9 @@ route registration</div>
                  <div className="text-red-400 bg-red-950/20 px-1">- return [usersRoute];</div>
                  <div className="text-emerald-400 bg-emerald-950/20 px-1">+ return [usersRoute, healthRoute];</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verification passed: <code>npm test</code> (12 passed, 0 failed). Checkpoint saved — 3 files changed.</span>
              </div>
            </div>
          )}

          {activeTab === 'headless' && (
            <div className="space-y-3.5 animate-entrance stagger-1 font-mono text-xs">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="terminal-prompt">$</span>
                <span className="text-white">
                  m31a -p "Review the diff for bugs" --output-format json
                </span>
              </div>

              <div className="p-3 rounded bg-[#121622] border border-[#222838] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Headless run complete
                  </span>
                  <span className="text-gray-400 text-[11px] tabular-nums">exit 0</span>
                </div>
                <div className="text-gray-400">Same tools, policies, and sandbox as the interactive TUI.</div>
              </div>

              <div className="p-3 rounded bg-[#0b0d13] border border-[#222838] text-gray-300 space-y-0.5">
                <div className="text-gray-500">{'{ '}</div>
                <div className="pl-4 text-emerald-400">"status": "success",</div>
                <div className="pl-4 text-gray-300">"findings": [],</div>
                <div className="pl-4 text-gray-300">"filesChanged": 3</div>
                <div className="text-gray-500">{' }'}</div>
              </div>

              <div className="text-xs text-gray-400">
                Need live events instead? Use <code className="text-emerald-400">--output-format stream-json</code>.
              </div>
            </div>
          )}

          {activeTab === 'isolation' && (
            <div className="space-y-3.5 animate-entrance stagger-1 font-mono text-xs">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="terminal-prompt">$</span>
                <span className="text-white">
                  m31a --worktree --sandbox "Refactor the cache layer"
                </span>
              </div>

              <div className="p-3 rounded bg-[#121622] border border-[#222838] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300 font-medium">Isolation boundaries active</span>
                  <span className="text-emerald-400 text-[11px] flex items-center gap-1">
                    <span className="status-dot" style={{ width: 6, height: 6, boxShadow: '0 0 0 2px #0d0f14, 0 0 6px 2px #34d399' }} />
                    CONTAINED
                  </span>
                </div>
                <div className="text-gray-400">✓ Git worktree created for the session</div>
                <div className="text-gray-400">✓ Container: ghcr.io/eshanized/m31a-sandbox:{version}</div>
                <div className="text-gray-400">✓ Tool calls confined to the sandbox boundary</div>
              </div>

              <div className="p-3 rounded bg-[#0b0d13] border border-[#222838] text-gray-300 space-y-1.5">
                <div className="text-gray-500"># Result arrives as a reviewable diff, not a silent merge</div>
                <div className="text-emerald-400">✓ 8 files changed · tests passed · worktree preserved</div>
                <div className="text-gray-400">$ m31a --resume latest</div>
              </div>

              <div className="text-xs text-gray-400">
                On macOS you can use <code className="text-emerald-400">sandbox-exec</code> profiles instead of a container.
              </div>
            </div>
          )}

          {activeTab === 'screenshot' && (
            <div className="space-y-3 animate-entrance stagger-1">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="text-gray-300">
                  Captured from the real M31A Ink terminal UI
                </span>
                <span className="text-gray-500 font-mono tabular-nums">1874 × 1006 native resolution</span>
              </div>
              <div className="relative rounded overflow-hidden border border-[#222838] bg-black">
                <Image
                  src="/images/m31a-tui-preview.png"
                  alt="M31A Ink terminal UI preview"
                  width={1874}
                  height={1006}
                  className="w-full h-auto object-cover rounded"
                  priority
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between px-4 py-2 bg-[#090b10] border-t border-[#222838] text-[11px] text-gray-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="status-dot" style={{ width: 6, height: 6, boxShadow: '0 0 0 2px #090b10, 0 0 6px 2px #34d399' }} />
              Runtime: Ready
            </span>
            <span className="hidden sm:inline text-gray-600">|</span>
            <span className="hidden sm:inline text-gray-400">Provider: NVIDIA NIM (OpenAI-compatible)</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-gray-400">
            <span><kbd className="px-1 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+P</kbd> palette</span>
            <span>•</span>
            <span><kbd className="px-1 py-0.5 rounded bg-[#161a26] border border-[#262e42] text-gray-300 text-[10px]">Ctrl+M</kbd> models</span>
          </div>
        </div>
      </div>
    </div>
  );
}