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
            <span className="ml-2 text-xs font-mono text-[#a1a1aa] truncate">
              m31a v{version} — TypeScript · Ink TUI · @m31a/core
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34a853]">
              <span className="status-dot" />
              <span className="hidden sm:inline">Runtime ready</span>
            </span>
            <button
              type="button"
              onClick={() => handleCopyCommand(siteConfig.installCommand)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors px-2.5 py-1 rounded-[6px] border border-[#27272a] bg-[#27272a]"
              title="Copy install command"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#34a853]" strokeWidth={1.5} />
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
          <div className="lg:col-span-3 bg-[#141416] border-b lg:border-b-0 lg:border-r border-[#27272a] p-2 overflow-x-auto lg:overflow-visible">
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
                        ? 'bg-[#27272a] text-[#f4f4f5] border-[#3f3f46]'
                        : 'text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#18181b] border-transparent'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#34a853]' : 'text-[#71717a]'}`}
                      strokeWidth={1.5}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-sans font-medium leading-tight">{mode.name}</div>
                      <div className="hidden lg:block text-[11px] font-mono text-[#71717a] mt-0.5 truncate">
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
                  <div className="flex items-start gap-2 text-[#a1a1aa] break-words">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#f4f4f5] min-w-0">
                      m31a &quot;Add a health endpoint and run the tests&quot;
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs py-2 px-3 rounded-[8px] bg-[#18181b] border border-[#27272a] text-[#a1a1aa]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                      <span className="text-[#f4f4f5] flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34a853] shrink-0" />
                        <span className="truncate">nvidia/nemotron-3-ultra-550b-a55b</span>
                      </span>
                      <span className="text-[#fbbc04] shrink-0">
                        Mode: auto_edit
                      </span>
                    </div>
                    <span className="text-[#71717a] tabular-nums">Session #67894301</span>
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setIsReasoningExpanded((prev) => !prev)}
                    onKeyDown={(e) => e.key === 'Enter' && setIsReasoningExpanded((prev) => !prev)}
                    className="p-3 rounded-[8px] bg-[#18181b] border border-[#27272a] space-y-1.5 cursor-pointer hover:border-[#3f3f46] transition-colors"
                    title="Click to toggle plan details"
                  >
                    <div className="text-xs font-medium text-[#f4f4f5] flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className="text-[#8ab4f8]">[PLAN]</span>
                        <span>Proposed steps</span>
                        <span className="text-xs text-[#71717a]">
                          ({isReasoningExpanded ? 'fold' : 'expand'})
                        </span>
                      </span>
                      <span className="text-xs bg-[#141416] text-[#a1a1aa] px-2 py-0.5 rounded-[4px] border border-[#27272a] tabular-nums shrink-0">
                        3 steps
                      </span>
                    </div>
                    <p className="text-xs text-[#a1a1aa]">
                      Inspect route registration, add a /health handler, then run the test suite.
                    </p>
                    {isReasoningExpanded && (
                      <div className="pt-2 text-xs text-[#f4f4f5] border-t border-[#27272a] space-y-1 font-mono">
                        <div>1. Read M31A.md, .m31a/.space/, and the router module.</div>
                        <div>2. Apply a patch adding GET /health with a JSON response.</div>
                        <div>3. Run npm test and save a History V2 checkpoint.</div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-2 text-xs text-[#34a853] pt-1">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>Verification passed: npm test (12 passed, 0 failed). Checkpoint saved.</span>
                  </div>
                </div>

                <div className="xl:col-span-5 rounded-[8px] bg-[#18181b] border border-[#27272a] p-3.5 space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#27272a] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[#71717a]">Tool:</span>
                      <span className="text-[#f4f4f5] font-medium">apply_patch</span>
                    </div>
                    <span className="text-[#34a853] text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                      Approved (default mode)
                    </span>
                  </div>

                  <div className="font-mono text-xs bg-[#141416] p-3 rounded-[6px] border border-[#27272a] space-y-1 text-[#f4f4f5] overflow-x-auto">
                    <div className="text-[#71717a]">*** Update File: src/routes/health.ts</div>
                    <div className="text-[#71717a]">@@ -12,4 +12,9 @@ route registration</div>
                    <div className="text-[#ea4335] bg-[#ea4335]/10 px-1.5 py-0.5 rounded-[4px] whitespace-nowrap">- return [usersRoute];</div>
                    <div className="text-[#34a853] bg-[#34a853]/10 px-1.5 py-0.5 rounded-[4px] whitespace-nowrap">+ return [usersRoute, healthRoute];</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-[6px] bg-[#141416] border border-[#27272a]">
                      <div className="text-[#71717a]">Impact risk</div>
                      <div className="text-[#34a853] font-medium mt-0.5 tabular-nums">LOW · 12/100</div>
                    </div>
                    <div className="p-2 rounded-[6px] bg-[#141416] border border-[#27272a]">
                      <div className="text-[#71717a]">History V2</div>
                      <div className="text-[#f4f4f5] font-medium mt-0.5">Checkpoint #14</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'impact' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#a1a1aa]">
                    <span className="terminal-prompt shrink-0">&gt;</span>
                    <span className="text-[#f4f4f5] break-all">/impact explain packages/cli/src/commands/about.ts</span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#f4f4f5] font-medium">SemanticDependencyGraph</span>
                      <span className="text-[#fbbc04] tabular-nums">Risk: MEDIUM (34/100)</span>
                    </div>
                    <div className="text-[#a1a1aa] space-y-1.5 border-l border-[#27272a] pl-3">
                      <div><span className="text-[#34a853]">depth 1</span> · acpCommandHandler.ts (1 direct caller)</div>
                      <div><span className="text-[#8ab4f8]">depth 2</span> · acpSession.ts (27 transitive callers)</div>
                      <div><span className="text-[#71717a]">depth 6</span> · packages/cli/src/m31a.tsx</div>
                    </div>
                  </div>

                  <div className="text-[#a1a1aa]">
                    Deterministic graph runs first, then the active model interprets evidence with full follow-up context.
                  </div>
                </div>

                <div className="xl:col-span-5 grid grid-cols-2 gap-3 min-w-0">
                  <div className="p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a]">
                    <div className="text-2xl font-medium text-[#f4f4f5] tabular-nums">28</div>
                    <div className="text-[#a1a1aa] mt-1">Affected files</div>
                  </div>
                  <div className="p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a]">
                    <div className="text-2xl font-medium text-[#34a853] tabular-nums">42.85%</div>
                    <div className="text-[#a1a1aa] mt-1">LCOV measured</div>
                  </div>
                  <div className="col-span-2 p-3 rounded-[8px] bg-[#141416] border border-[#27272a] text-[#a1a1aa]">
                    Unmeasured targets remain distinct from 0% coverage during agent planning.
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'remote' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#a1a1aa]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#f4f4f5]">m31a remote connect</span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#f4f4f5] font-medium">Telegram Remote Assistant</span>
                      <span className="text-[#34a853]">Paired · Local keys</span>
                    </div>
                    <div className="text-[#a1a1aa] space-y-1">
                      <div>✓ Outbound WebSocket relay connected (no inbound ports)</div>
                      <div>✓ Workspace allowlist verified with 256-bit gateway secret</div>
                      <div>✓ Commands: /pair, /new, /status, /cancel, /model</div>
                    </div>
                  </div>
                </div>

                <div className="xl:col-span-5 p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] space-y-2.5 min-w-0">
                  <div className="text-[#a1a1aa]">Telegram inline approval request:</div>
                  <div className="text-[#f4f4f5] bg-[#141416] p-2.5 rounded-[6px] border border-[#27272a]">
                    apply_patch → src/auth/session.ts (+14 -3)
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#1c2d21] text-[#34a853] border border-[#34a853]/35">
                      Approve edit
                    </span>
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#361a1a] text-[#ea4335] border border-[#ea4335]/30">
                      Deny
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'headless' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-6 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#a1a1aa]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#f4f4f5] break-all">
                      m31a -p &quot;Review the diff for bugs&quot; --output-format json
                    </span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#f4f4f5] font-medium flex items-center gap-2">
                        <span className="status-dot" />
                        Headless run complete
                      </span>
                      <span className="text-[#a1a1aa] tabular-nums">exit 0</span>
                    </div>
                    <div className="text-[#a1a1aa]">Same tools, policies, and sandbox as the interactive TUI.</div>
                  </div>

                  <div className="text-xs text-[#a1a1aa]">
                    Stream live events in CI with <code className="text-[#34a853]">--output-format stream-json</code>.
                  </div>
                </div>

                <div className="xl:col-span-6 p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] text-[#f4f4f5] space-y-1 min-w-0">
                  <div className="text-[#71717a]">{'{'}</div>
                  <div className="pl-4 text-[#34a853]">&quot;status&quot;: &quot;success&quot;,</div>
                  <div className="pl-4 text-[#f4f4f5]">&quot;findings&quot;: [],</div>
                  <div className="pl-4 text-[#f4f4f5]">&quot;filesChanged&quot;: 3</div>
                  <div className="text-[#71717a]">{'}'}</div>
                </div>
              </div>
            )}

            {activeTab === 'isolation' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 font-mono text-xs items-start">
                <div className="xl:col-span-7 space-y-3 min-w-0">
                  <div className="flex items-start gap-2 text-[#a1a1aa]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="text-[#f4f4f5] break-all">
                      m31a --worktree --sandbox &quot;Refactor the cache layer&quot;
                    </span>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#f4f4f5] font-medium">Isolation boundaries active</span>
                      <span className="text-[#34a853] flex items-center gap-1.5">
                        <span className="status-dot" />
                        Contained
                      </span>
                    </div>
                    <div className="text-[#a1a1aa]">• Persistent runtime mounted at ~/.m31a/sandbox-runtime</div>
                    <div className="text-[#a1a1aa] break-all">• Container: ghcr.io/eshanized/m31a-sandbox:{version}</div>
                    <div className="text-[#a1a1aa]">• Fail-closed AppContainer / Seatbelt / Docker boundaries</div>
                  </div>
                </div>

                <div className="xl:col-span-5 p-3.5 rounded-[8px] bg-[#18181b] border border-[#27272a] text-[#f4f4f5] space-y-1.5 min-w-0">
                  <div className="text-[#71717a]"># Result arrives as a reviewable diff</div>
                  <div className="text-[#34a853]">8 files changed · tests passed · worktree preserved</div>
                  <div className="text-[#a1a1aa]">$ m31a --resume latest</div>
                </div>
              </div>
            )}

            {activeTab === 'screenshot' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a1a1aa]">
                  <span className="text-[#f4f4f5]">
                    Captured from the M31A Ink terminal UI
                  </span>
                  <span className="text-[#71717a] font-mono tabular-nums">1874 × 1006</span>
                </div>
                <div className="relative rounded-[8px] overflow-hidden border border-[#27272a] bg-[#141416]">
                  <Image
                    src="/images/start-screen.png"
                    alt="M31A Ink terminal UI preview"
                    width={1920}
                    height={1080}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            )}

            {activeTab === 'video' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a1a1aa]">
                  <span className="text-[#f4f4f5]">M31A 90-second product walkthrough</span>
                  <span className="text-[#71717a] font-mono tabular-nums">1920 × 1080</span>
                </div>
                <div className="relative rounded-[8px] overflow-hidden border border-[#27272a] bg-[#141416] aspect-video">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/start-screen.png"
                    className="w-full h-full object-cover"
                    aria-label="M31A product walkthrough video"
                  >
                    <source src="/videos/features.mp4" type="video/mp4" />
                    Your browser does not support HTML5 video.
                  </video>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer keycaps bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#141416] border-t border-[#27272a] text-xs text-[#a1a1aa]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#34a853]">
              <span className="status-dot" />
              Ready
            </span>
            <span className="hidden sm:inline text-[#3f3f46]">|</span>
            <span className="hidden sm:inline">NIM · Groq · OpenRouter · TokenRouter · OrcaRouter · Cloudflare</span>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span><kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#18181b] border border-[#27272a] text-[#f4f4f5]">Ctrl+P</kbd> palette</span>
            <span aria-hidden="true">·</span>
            <span><kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#18181b] border border-[#27272a] text-[#f4f4f5]">Ctrl+M</kbd> models</span>
          </div>
        </div>
      </div>
    </div>
  );
}
