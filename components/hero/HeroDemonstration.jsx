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
  { id: 'execution', name: 'Interactive TUI', sub: 'Ink · Diff & verify', icon: Play },
  { id: 'impact', name: 'M31A Impact', sub: 'AST & LCOV graph', icon: Network },
  { id: 'remote', name: 'Telegram Remote', sub: 'm31a remote', icon: Send },
  { id: 'headless', name: 'Headless & JSON', sub: '-p stream-json', icon: Terminal },
  { id: 'isolation', name: 'Worktree & Sandbox', sub: 'AppContainer · Docker', icon: GitBranch },
  { id: 'screenshot', name: 'Captured TUI', sub: '1874 × 1006', icon: Eye },
  { id: 'video', name: 'Intro Video', sub: '90s walkthrough', icon: Film },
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
            <span className="eb-tri" aria-hidden="true">
              <span className="eb-dot eb-dot--green" />
              <span className="eb-dot eb-dot--yellow" />
              <span className="eb-dot eb-dot--cyan" />
            </span>
            <span className="ml-2 text-xs font-mono text-[#aeb8b7] truncate">
              m31a v{version} — TypeScript · Ink TUI · @m31a/core
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8ccf7e]">
              <span className="status-dot" />
              <span className="hidden sm:inline">Runtime ready</span>
            </span>
            <button
              type="button"
              onClick={() => handleCopyCommand(siteConfig.installCommand)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#aeb8b7] hover:text-[#e1e6e5] transition-colors px-2.5 py-1 rounded-[6px] border border-[#2d383c] bg-[#263034]"
              title="Copy install command"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#8ccf7e]" strokeWidth={1.5} />
              ) : (
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
              <span>{copied ? 'Copied' : 'npx m31a'}</span>
            </button>
          </div>
        </div>

        {/* Split IDE/Console Shell: Left Vertical Mode Rail + Right Active Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Mode Sidebar Rail */}
          <div className="lg:col-span-3 bg-[#161c1f] border-b lg:border-b-0 lg:border-r border-[#2d383c] p-2 overflow-x-auto lg:overflow-visible">
            <div className="flex lg:flex-col gap-1 w-max lg:w-full">
              {DEMO_MODES.map((mode) => {
                const Icon = mode.icon;
                const isActive = activeTab === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveTab(mode.id)}
                    aria-pressed={isActive}
                    className={`flex items-center gap-3 px-3 py-2.5 text-left rounded-[6px] transition-colors whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-[#263034] text-[#e1e6e5] border-[#415056]'
                        : 'text-[#aeb8b7] hover:text-[#e1e6e5] hover:bg-[#1e2629] border-transparent'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#8ccf7e]' : 'text-[#7f8d90]'}`}
                      strokeWidth={1.5}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-sans font-medium leading-tight">{mode.name}</div>
                      <div className="hidden lg:block text-[11px] font-mono text-[#7f8d90] mt-0.5 truncate">
                        {mode.sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Active Workbench Pane */}
          <div className="lg:col-span-9 terminal-content p-4 md:p-6 min-h-[310px] flex flex-col justify-between">
            {activeTab === 'execution' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#aeb8b7] break-words">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#e1e6e5] min-w-0">
                      m31a &quot;Add a health endpoint and run the tests&quot;
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs py-2 px-3 rounded-[8px] bg-[#1e2629] border border-[#2d383c] text-[#aeb8b7]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                      <span className="text-[#e1e6e5] flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8ccf7e] shrink-0" />
                        <span className="truncate">nvidia/nemotron-3-ultra-550b-a55b</span>
                      </span>
                      <span className="text-[#e5c76b] shrink-0">
                        Mode: auto_edit
                      </span>
                    </div>
                    <span className="text-[#7f8d90] tabular-nums">Session #67894301</span>
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setIsReasoningExpanded((prev) => !prev)}
                    onKeyDown={(e) => e.key === 'Enter' && setIsReasoningExpanded((prev) => !prev)}
                    className="p-3 rounded-[8px] bg-[#1e2629] border border-[#2d383c] space-y-1.5 cursor-pointer hover:border-[#415056] transition-colors"
                    title="Click to toggle plan details"
                  >
                    <div className="text-xs font-medium text-[#e1e6e5] flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className="text-[#6cbfbf]">[PLAN]</span>
                        <span>Proposed steps</span>
                        <span className="text-xs text-[#7f8d90]">
                          ({isReasoningExpanded ? 'fold' : 'expand'})
                        </span>
                      </span>
                      <span className="text-xs bg-[#161c1f] text-[#aeb8b7] px-2 py-0.5 rounded-[4px] border border-[#2d383c] tabular-nums shrink-0">
                        3 steps
                      </span>
                    </div>
                    <p className="text-xs text-[#aeb8b7]">
                      Inspect route registration, add a /health handler, then run the test suite.
                    </p>
                    {isReasoningExpanded && (
                      <div className="pt-2 text-xs text-[#e1e6e5] border-t border-[#2d383c] space-y-1 font-mono">
                        <div>1. Read M31A.md, .m31a/.space/, and the router module.</div>
                        <div>2. Apply a patch adding GET /health with a JSON response.</div>
                        <div>3. Run npm test and save a History V2 checkpoint.</div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-2 text-xs text-[#8ccf7e] pt-1">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>Verification passed: npm test (12 passed, 0 failed). Checkpoint saved.</span>
                  </div>
                </div>

                <div className="xl:col-span-5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] p-3.5 space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#2d383c] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[#7f8d90]">Tool:</span>
                      <span className="text-[#e1e6e5] font-medium">apply_patch</span>
                    </div>
                    <span className="text-[#8ccf7e] text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                      Approved (default mode)
                    </span>
                  </div>

                  <div className="font-mono text-xs bg-[#161c1f] p-3 rounded-[6px] border border-[#2d383c] space-y-1 text-[#e1e6e5] overflow-x-auto">
                    <div className="text-[#7f8d90]">*** Update File: src/routes/health.ts</div>
                    <div className="text-[#7f8d90]">@@ -12,4 +12,9 @@ route registration</div>
                    <div className="text-[#e57474] bg-[#e57474]/10 px-1.5 py-0.5 rounded-[4px] whitespace-nowrap">- return [usersRoute];</div>
                    <div className="text-[#8ccf7e] bg-[#8ccf7e]/10 px-1.5 py-0.5 rounded-[4px] whitespace-nowrap">+ return [usersRoute, healthRoute];</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-[6px] bg-[#161c1f] border border-[#2d383c]">
                      <div className="text-[#7f8d90]">Impact risk</div>
                      <div className="text-[#8ccf7e] font-medium mt-0.5 tabular-nums">LOW · 12/100</div>
                    </div>
                    <div className="p-2 rounded-[6px] bg-[#161c1f] border border-[#2d383c]">
                      <div className="text-[#7f8d90]">History V2</div>
                      <div className="text-[#e1e6e5] font-medium mt-0.5">Checkpoint #14</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'impact' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#aeb8b7]">
                    <span className="terminal-prompt shrink-0">&gt;</span>
                    <span className="text-[#e1e6e5] break-all">/impact explain packages/cli/src/commands/about.ts</span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#e1e6e5] font-medium">SemanticDependencyGraph</span>
                      <span className="text-[#e5c76b] tabular-nums">Risk: MEDIUM (34/100)</span>
                    </div>
                    <div className="text-[#aeb8b7] space-y-1.5 border-l border-[#2d383c] pl-3">
                      <div><span className="text-[#8ccf7e]">depth 1</span> · acpCommandHandler.ts (1 direct caller)</div>
                      <div><span className="text-[#6cbfbf]">depth 2</span> · acpSession.ts (27 transitive callers)</div>
                      <div><span className="text-[#7f8d90]">depth 6</span> · packages/cli/src/m31a.tsx</div>
                    </div>
                  </div>

                  <div className="text-[#aeb8b7]">
                    Deterministic graph runs first, then the active model interprets evidence with full follow-up context.
                  </div>
                </div>

                <div className="xl:col-span-5 grid grid-cols-2 gap-3 min-w-0">
                  <div className="p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c]">
                    <div className="text-2xl font-medium text-[#e1e6e5] tabular-nums">28</div>
                    <div className="text-[#aeb8b7] mt-1">Affected files</div>
                  </div>
                  <div className="p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c]">
                    <div className="text-2xl font-medium text-[#8ccf7e] tabular-nums">42.85%</div>
                    <div className="text-[#aeb8b7] mt-1">LCOV measured</div>
                  </div>
                  <div className="col-span-2 p-3 rounded-[8px] bg-[#161c1f] border border-[#2d383c] text-[#aeb8b7]">
                    Unmeasured targets remain distinct from 0% coverage during agent planning.
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'remote' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#aeb8b7]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#e1e6e5]">m31a remote connect</span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#e1e6e5] font-medium">Telegram Remote Assistant</span>
                      <span className="text-[#8ccf7e]">Paired · Local keys</span>
                    </div>
                    <div className="text-[#aeb8b7] space-y-1">
                      <div>✓ Outbound WebSocket relay connected (no inbound ports)</div>
                      <div>✓ Workspace allowlist verified with 256-bit gateway secret</div>
                      <div>✓ Commands: /pair, /new, /status, /cancel, /model</div>
                    </div>
                  </div>
                </div>

                <div className="xl:col-span-5 p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] space-y-2.5 min-w-0">
                  <div className="text-[#aeb8b7]">Telegram inline approval request:</div>
                  <div className="text-[#e1e6e5] bg-[#161c1f] p-2.5 rounded-[6px] border border-[#2d383c]">
                    apply_patch → src/auth/session.ts (+14 -3)
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#1c2d21] text-[#8ccf7e] border border-[#8ccf7e]/35">
                      Approve edit
                    </span>
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#361a1a] text-[#e57474] border border-[#e57474]/30">
                      Deny
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'headless' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-6 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#aeb8b7]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#e1e6e5] break-all">
                      m31a -p &quot;Review the diff for bugs&quot; --output-format json
                    </span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#e1e6e5] font-medium flex items-center gap-2">
                        <span className="status-dot" />
                        Headless run complete
                      </span>
                      <span className="text-[#aeb8b7] tabular-nums">exit 0</span>
                    </div>
                    <div className="text-[#aeb8b7]">Same tools, policies, and sandbox as the interactive TUI.</div>
                  </div>

                  <div className="text-xs text-[#aeb8b7]">
                    Stream live events in CI with <code className="text-[#8ccf7e]">--output-format stream-json</code>.
                  </div>
                </div>

                <div className="xl:col-span-6 p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] text-[#e1e6e5] space-y-1 min-w-0">
                  <div className="text-[#7f8d90]">{'{'}</div>
                  <div className="pl-4 text-[#8ccf7e]">&quot;status&quot;: &quot;success&quot;,</div>
                  <div className="pl-4 text-[#e1e6e5]">&quot;findings&quot;: [],</div>
                  <div className="pl-4 text-[#e1e6e5]">&quot;filesChanged&quot;: 3</div>
                  <div className="text-[#7f8d90]">{'}'}</div>
                </div>
              </div>
            )}

            {activeTab === 'isolation' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#aeb8b7]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#e1e6e5] break-all">
                      m31a --worktree --sandbox &quot;Refactor the cache layer&quot;
                    </span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#e1e6e5] font-medium">Isolation boundaries active</span>
                      <span className="text-[#8ccf7e] flex items-center gap-1.5">
                        <span className="status-dot" />
                        Contained
                      </span>
                    </div>
                    <div className="text-[#aeb8b7]">• Persistent runtime mounted at ~/.m31a/sandbox-runtime</div>
                    <div className="text-[#aeb8b7] break-all">• Container: ghcr.io/eshanized/m31a-sandbox:{version}</div>
                    <div className="text-[#aeb8b7]">• Fail-closed AppContainer / Seatbelt / Docker boundaries</div>
                  </div>
                </div>

                <div className="xl:col-span-5 p-3.5 rounded-[8px] bg-[#1e2629] border border-[#2d383c] text-[#e1e6e5] space-y-1.5 min-w-0">
                  <div className="text-[#7f8d90]"># Result arrives as a reviewable diff</div>
                  <div className="text-[#8ccf7e]">8 files changed · tests passed · worktree preserved</div>
                  <div className="text-[#aeb8b7]">$ m31a --resume latest</div>
                </div>
              </div>
            )}

            {activeTab === 'screenshot' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#aeb8b7]">
                  <span className="text-[#e1e6e5]">
                    Captured from the M31A Ink terminal UI
                  </span>
                  <span className="text-[#7f8d90] font-mono tabular-nums">1874 × 1006</span>
                </div>
                <div className="relative rounded-[8px] overflow-hidden border border-[#2d383c] bg-[#161c1f]">
                  <Image
                    src="/images/m31a-tui-preview.webp"
                    alt="M31A Ink terminal UI preview"
                    width={1874}
                    height={1006}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            )}

            {activeTab === 'video' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#aeb8b7]">
                  <span className="text-[#e1e6e5]">M31A 90-second product walkthrough</span>
                  <span className="text-[#7f8d90] font-mono tabular-nums">1920 × 1080</span>
                </div>
                <div className="relative rounded-[8px] overflow-hidden border border-[#2d383c] bg-[#161c1f] aspect-video">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/m31a-tui-preview.webp"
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
        </div>

        {/* Footer keycaps bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#161c1f] border-t border-[#2d383c] text-xs text-[#aeb8b7]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#8ccf7e]">
              <span className="status-dot" />
              Ready
            </span>
            <span className="hidden sm:inline text-[#415056]">|</span>
            <span className="hidden sm:inline">NIM · Groq · OpenRouter · TokenRouter · OrcaRouter · Cloudflare</span>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span><kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#1e2629] border border-[#2d383c] text-[#e1e6e5]">Ctrl+P</kbd> palette</span>
            <span aria-hidden="true">·</span>
            <span><kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#1e2629] border border-[#2d383c] text-[#e1e6e5]">Ctrl+M</kbd> models</span>
          </div>
        </div>
      </div>
    </div>
  );
}
