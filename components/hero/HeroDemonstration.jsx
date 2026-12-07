'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Terminal,
  Eye,
  CheckCircle2,
  Play,
  GitBranch,
  Network,
  Send,
  Film,
  Copy,
  Check,
} from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

const DEMO_MODES = [
  { id: 'execution', name: 'Interactive TUI', icon: Play },
  { id: 'impact', name: 'M31A Impact', icon: Network },
  { id: 'remote', name: 'Telegram Remote', icon: Send },
  { id: 'headless', name: 'Headless & JSON', icon: Terminal },
  { id: 'isolation', name: 'Worktree & Sandbox', icon: GitBranch },
  { id: 'screenshot', name: 'Captured TUI', icon: Eye },
  { id: 'video', name: 'Intro Video', icon: Film },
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
    <div className="w-full min-w-0 relative z-10 text-left">
      <div className="terminal-window w-full min-w-0">
        {/* Top chrome bar */}
        <div className="terminal-titlebar flex-wrap">
          <div className="flex items-center gap-2 min-w-0">
            <span className="terminal-dot" />
            <span className="terminal-dot" />
            <span className="terminal-dot" />
            <span className="ml-2 text-xs font-mono text-[#a3a9b8] truncate">
              m31a v{version} — TypeScript · Ink TUI
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4cc38a]">
              <span className="status-dot" />
              <span className="hidden sm:inline">Runtime ready</span>
            </span>
            <button
              type="button"
              onClick={() => handleCopyCommand(siteConfig.installCommand)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a3a9b8] hover:text-[#eef0f5] transition-colors px-2 py-1 rounded-[6px] border border-[#252c3b] bg-[#1a1e28]"
              title="Copy install command"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#4cc38a]" strokeWidth={1.5} />
              ) : (
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
              <span>{copied ? 'Copied' : 'npx m31a'}</span>
            </button>
          </div>
        </div>

        {/* Mode switcher — wraps cleanly on desktop, scrollable on narrow mobile */}
        <div className="px-3 py-2 bg-[#0f121b] border-b border-[#252c3b] overflow-x-auto sm:overflow-visible">
          <div className="flex items-center sm:flex-wrap gap-1 w-max sm:w-full">
            {DEMO_MODES.map((mode) => {
              const Icon = mode.icon;
              const isActive = activeTab === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveTab(mode.id)}
                  className={`flex items-center gap-1.5 px-2.5 h-8 text-xs font-sans font-medium rounded-[6px] transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#1a1e28] text-[#eef0f5] border border-[#384258]'
                      : 'text-[#a3a9b8] hover:text-[#eef0f5] border border-transparent'
                  }`}
                  aria-pressed={isActive}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                  <span>{mode.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Terminal body */}
        <div className="terminal-content space-y-4">
          {activeTab === 'execution' && (
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-[#a3a9b8] break-words">
                <span className="terminal-prompt shrink-0">$</span>
                <span className="text-[#eef0f5] min-w-0">
                  m31a &quot;Add a health endpoint and run the tests&quot;
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs py-2 px-3 rounded-[8px] bg-[#11141c] border border-[#252c3b] text-[#a3a9b8]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                  <span className="text-[#eef0f5] flex items-center gap-1.5 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ef5343] shrink-0" />
                    <span className="truncate">nvidia/nemotron-3-ultra-550b-a55b</span>
                  </span>
                  <span className="text-[#4cc38a] shrink-0">
                    Mode: default
                  </span>
                </div>
                <span className="text-[#7a8296] tabular-nums">Session #02402e19</span>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsReasoningExpanded((prev) => !prev)}
                onKeyDown={(e) => e.key === 'Enter' && setIsReasoningExpanded((prev) => !prev)}
                className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b] space-y-1.5 cursor-pointer hover:border-[#384258] transition-colors"
                title="Click to toggle plan details"
              >
                <div className="text-xs font-medium text-[#eef0f5] flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span>[PLAN] Proposed steps</span>
                    <span className="text-xs text-[#7a8296]">
                      ({isReasoningExpanded ? 'fold' : 'expand'})
                    </span>
                  </span>
                  <span className="text-xs bg-[#1a1e28] text-[#a3a9b8] px-2 py-0.5 rounded-[4px] border border-[#252c3b] tabular-nums shrink-0">
                    3 steps
                  </span>
                </div>
                <p className="text-xs text-[#a3a9b8]">
                  Inspect route registration, add a /health handler, then run the test suite.
                </p>
                {isReasoningExpanded && (
                  <div className="pt-2 text-xs text-[#eef0f5] border-t border-[#252c3b] space-y-1 font-mono">
                    <div>1. Read M31A.md and the existing router module.</div>
                    <div>2. Apply a patch adding GET /health with a JSON response.</div>
                    <div>3. Run npm test and save a History V2 checkpoint.</div>
                  </div>
                )}
              </div>

              <div className="rounded-[8px] bg-[#11141c] border border-[#252c3b] p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#252c3b] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#7a8296]">Tool:</span>
                    <span className="text-[#eef0f5] font-medium">apply_patch</span>
                  </div>
                  <span className="text-[#4cc38a] text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    Approved (default mode)
                  </span>
                </div>

                <div className="font-mono text-xs bg-[#0b0d14] p-2.5 rounded-[6px] border border-[#252c3b] space-y-0.5 text-[#eef0f5] overflow-x-auto">
                  <div className="text-[#7a8296]">*** Update File: src/routes/health.ts</div>
                  <div className="text-[#7a8296]">@@ -12,4 +12,9 @@ route registration</div>
                  <div className="text-[#e5484d] bg-[#e5484d]/10 px-1 whitespace-nowrap">- return [usersRoute];</div>
                  <div className="text-[#4cc38a] bg-[#4cc38a]/10 px-1 whitespace-nowrap">+ return [usersRoute, healthRoute];</div>
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-[#4cc38a] pt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Verification passed: npm test (12 passed, 0 failed). Checkpoint saved.</span>
              </div>
            </div>
          )}

          {activeTab === 'impact' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-start gap-2 text-[#a3a9b8]">
                <span className="terminal-prompt shrink-0">&gt;</span>
                <span className="text-[#eef0f5] break-all">/impact explain packages/cli/src/commands/about.ts</span>
              </div>

              <div className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#eef0f5] font-medium">SemanticDependencyGraph</span>
                  <span className="text-[#ef5343] tabular-nums">Risk: MEDIUM (34/100)</span>
                </div>
                <div className="text-[#a3a9b8] space-y-1">
                  <div>depth 1 · acpCommandHandler.ts (1 direct caller)</div>
                  <div>depth 2 · acpSession.ts (27 transitive callers)</div>
                  <div>depth 6 · packages/cli/src/m31a.tsx</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b]">
                  <div className="text-lg font-medium text-[#eef0f5] tabular-nums">28</div>
                  <div className="text-[#a3a9b8] mt-0.5">Affected files</div>
                </div>
                <div className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b]">
                  <div className="text-lg font-medium text-[#4cc38a] tabular-nums">42.85%</div>
                  <div className="text-[#a3a9b8] mt-0.5">LCOV measured</div>
                </div>
              </div>

              <div className="text-[#a3a9b8]">
                TypeScript AST, JSON manifest, and Python lexical extraction run locally before edits.
              </div>
            </div>
          )}

          {activeTab === 'remote' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-start gap-2 text-[#a3a9b8]">
                <span className="terminal-prompt shrink-0">$</span>
                <span className="text-[#eef0f5]">m31a remote connect</span>
              </div>

              <div className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#eef0f5] font-medium">Telegram Remote Assistant</span>
                  <span className="text-[#4cc38a]">Paired · Local keys</span>
                </div>
                <div className="text-[#a3a9b8] space-y-1">
                  <div>✓ Outbound WebSocket relay connected (no inbound ports)</div>
                  <div>✓ Workspace allowlist verified with 256-bit gateway secret</div>
                  <div>✓ Commands: /pair, /new, /status, /cancel, /model</div>
                </div>
              </div>

              <div className="p-3 rounded-[8px] bg-[#0b0d14] border border-[#252c3b] space-y-2">
                <div className="text-[#a3a9b8]">Telegram inline approval request:</div>
                <div className="text-[#eef0f5]">apply_patch → src/auth/session.ts (+14 -3)</div>
                <div className="flex items-center gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded-[4px] bg-[#122c22] text-[#4cc38a] border border-[#4cc38a]/30">
                    Approve edit
                  </span>
                  <span className="px-2.5 py-1 rounded-[4px] bg-[#1a1e28] text-[#a3a9b8] border border-[#252c3b]">
                    Deny
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'headless' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-start gap-2 text-[#a3a9b8]">
                <span className="terminal-prompt shrink-0">$</span>
                <span className="text-[#eef0f5] break-all">
                  m31a -p &quot;Review the diff for bugs&quot; --output-format json
                </span>
              </div>

              <div className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#eef0f5] font-medium flex items-center gap-2">
                    <span className="status-dot" />
                    Headless run complete
                  </span>
                  <span className="text-[#a3a9b8] tabular-nums">exit 0</span>
                </div>
                <div className="text-[#a3a9b8]">Same tools, policies, and sandbox as the interactive TUI.</div>
              </div>

              <div className="p-3 rounded-[8px] bg-[#0b0d14] border border-[#252c3b] text-[#eef0f5] space-y-0.5">
                <div className="text-[#7a8296]">{'{'}</div>
                <div className="pl-4 text-[#4cc38a]">&quot;status&quot;: &quot;success&quot;,</div>
                <div className="pl-4 text-[#eef0f5]">&quot;findings&quot;: [],</div>
                <div className="pl-4 text-[#eef0f5]">&quot;filesChanged&quot;: 3</div>
                <div className="text-[#7a8296]">{'}'}</div>
              </div>

              <div className="text-xs text-[#a3a9b8]">
                Stream live events in CI with <code className="text-[#4cc38a]">--output-format stream-json</code>.
              </div>
            </div>
          )}

          {activeTab === 'isolation' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-start gap-2 text-[#a3a9b8]">
                <span className="terminal-prompt shrink-0">$</span>
                <span className="text-[#eef0f5] break-all">
                  m31a --worktree --sandbox &quot;Refactor the cache layer&quot;
                </span>
              </div>

              <div className="p-3 rounded-[8px] bg-[#11141c] border border-[#252c3b] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#eef0f5] font-medium">Isolation boundaries active</span>
                  <span className="text-[#4cc38a] flex items-center gap-1.5">
                    <span className="status-dot" />
                    Contained
                  </span>
                </div>
                <div className="text-[#a3a9b8]">• Git worktree created for the session</div>
                <div className="text-[#a3a9b8] break-all">• Container: ghcr.io/eshanized/m31a-sandbox:{version}</div>
                <div className="text-[#a3a9b8]">• Tool calls confined to the sandbox boundary</div>
              </div>

              <div className="p-3 rounded-[8px] bg-[#0b0d14] border border-[#252c3b] text-[#eef0f5] space-y-1">
                <div className="text-[#7a8296]"># Result arrives as a reviewable diff</div>
                <div className="text-[#4cc38a]">8 files changed · tests passed · worktree preserved</div>
                <div className="text-[#a3a9b8]">$ m31a --resume latest</div>
              </div>
            </div>
          )}

          {activeTab === 'screenshot' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a3a9b8]">
                <span className="text-[#eef0f5]">
                  Captured from the M31A Ink terminal UI
                </span>
                <span className="text-[#7a8296] font-mono tabular-nums">1874 × 1006</span>
              </div>
              <div className="relative rounded-[8px] overflow-hidden border border-[#252c3b] bg-[#0b0d14]">
                <Image
                  src="/images/m31a-tui-preview.png"
                  alt="M31A Ink terminal UI preview"
                  width={1874}
                  height={1006}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          )}

          {activeTab === 'video' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a3a9b8]">
                <span className="text-[#eef0f5]">M31A 90-second product walkthrough</span>
                <span className="text-[#7a8296] font-mono tabular-nums">1920 × 1080</span>
              </div>
              <div className="relative rounded-[8px] overflow-hidden border border-[#252c3b] bg-[#0b0d14] aspect-video">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/m31a-tui-preview.png"
                  className="w-full h-full object-cover"
                  aria-label="M31A product walkthrough video"
                >
                  <source src="/videos/intro.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>
            </div>
          )}
        </div>

        {/* Footer keycaps bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0f121b] border-t border-[#252c3b] text-xs text-[#a3a9b8]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#4cc38a]">
              <span className="status-dot" />
              Ready
            </span>
            <span className="hidden sm:inline text-[#384258]">|</span>
            <span className="hidden sm:inline">NIM · Groq · OpenRouter · TokenRouter</span>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span><kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#1a1e28] border border-[#252c3b] text-[#eef0f5]">Ctrl+P</kbd> palette</span>
            <span aria-hidden="true">·</span>
            <span><kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#1a1e28] border border-[#252c3b] text-[#eef0f5]">Ctrl+M</kbd> models</span>
          </div>
        </div>
      </div>
    </div>
  );
}
