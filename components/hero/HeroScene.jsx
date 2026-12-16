'use client';

import { useEffect, useRef, useState } from 'react';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

const COMMAND = 'm31a "/impact explain src/commands/about.ts"';

const IMPACT_NODES = [
  { depth: 'target', file: 'about.ts', meta: 'risk 12/100', role: 'redline' },
  { depth: 'depth 1', file: 'acpCommandHandler.ts', meta: '1 caller', role: 'default' },
  { depth: 'depth 2', file: 'acpSession.ts', meta: '27 callers', role: 'default' },
  { depth: 'depth 6', file: 'm31a.tsx', meta: 'entrypoint', role: 'accent' },
];

const QUICKSTART_ACTIONS = [
  { key: 'Alt+1', title: 'Explore codebase', desc: 'Summarize architecture and key entry points' },
  { key: 'Alt+2', title: 'Inspect git changes', desc: 'Review working tree status and recent commits' },
  { key: 'Alt+3', title: 'Run project checks', desc: 'Verify build, lint, typecheck, and test health' },
  { key: 'Alt+4', title: 'Find & fix a bug', desc: 'Trace an error or failing test to its root cause' },
];

const PROVIDERS_SIDEBAR = [
  { name: 'NVIDIA NIM', active: true, ok: true },
  { name: 'Groq', active: false, ok: false },
  { name: 'OpenRouter', active: false, ok: true },
  { name: 'TokenRouter', active: false, ok: true },
  { name: 'OrcaRouter', active: false, ok: false },
  { name: 'Cloudflare AI', active: false, ok: false },
];

const APPROVAL_MODES = [
  { id: 'act', label: 'Act', tag: 'act', color: 'rgb(var(--accent))' },
  { id: 'auto_edit', label: 'Auto-Edit', tag: 'auto-edit', color: 'rgb(var(--warning))' },
  { id: 'plan', label: 'Plan', tag: 'plan · read-only', color: 'rgb(var(--eb-cyan))' },
];

// Graph paths drawn around the workbench
const GRAPH_COLORS = [
  'rgb(var(--eb-green))',
  'rgb(var(--eb-cyan))',
  'rgb(var(--eb-blue))',
  'rgb(var(--eb-yellow))',
  'rgb(var(--eb-magenta))',
  'rgb(var(--redline))',
];

const GRAPH_PATHS = [
  'M64 190 C140 190 170 70 250 70',
  'M64 190 C140 190 170 310 250 310',
  'M250 70 C330 70 360 62 430 62',
  'M250 70 C340 110 360 190 430 190',
  'M250 310 C340 310 360 198 430 198',
  'M430 62 C500 70 520 110 560 130',
  'M430 190 C500 190 520 190 560 190',
  'M430 198 C500 210 525 250 560 262',
];

const GRAPH_NODES = [
  { x: 250, y: 70, label: 'depth 1', color: 0 },
  { x: 250, y: 310, label: 'depth 3', color: 1 },
  { x: 430, y: 62, label: 'depth 2', color: 2 },
  { x: 430, y: 190, label: '27 callers', color: 3 },
  { x: 560, y: 130, label: 'entrypoint', color: 0 },
  { x: 560, y: 262, label: 'tests linked', color: 1 },
];

function DependencyGraph() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55 sm:opacity-90"
      viewBox="0 0 640 380"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
    >
      {GRAPH_PATHS.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={100}
          stroke={GRAPH_COLORS[i % GRAPH_COLORS.length]}
          strokeWidth="1"
          opacity="0.34"
          className="draw-line"
          style={{ '--draw-delay': `${i * 150}ms` }}
        />
      ))}
      {GRAPH_PATHS.map((d, i) => (
        <path
          key={`flow-${d}`}
          d={d}
          stroke={GRAPH_COLORS[i % GRAPH_COLORS.length]}
          strokeWidth="1.35"
          opacity="0.45"
          className="flow-line"
        />
      ))}
      {GRAPH_NODES.map((node) => (
        <g key={`${node.x}-${node.y}`} stroke={GRAPH_COLORS[node.color % GRAPH_COLORS.length]}>
          <circle cx={node.x} cy={node.y} r="4" fill="rgb(var(--surface))" stroke="currentColor" strokeWidth="1.2" />
          <circle cx={node.x} cy={node.y} r="1.6" fill="currentColor" />
        </g>
      ))}
      <circle cx="48" cy="190" r="6" fill="none" stroke="rgb(var(--eb-red))" strokeWidth="1.4" />
      <circle cx="48" cy="190" r="2.4" fill="rgb(var(--eb-red))" />
    </svg>
  );
}

export default function HeroScene() {
  const { version } = useLiveMetrics();
  const sceneRef = useRef(null);
  const [view, setView] = useState('start');
  const [modeIndex, setModeIndex] = useState(1); // Auto-Edit default matching start-screen.png
  const [selectedQuick, setSelectedQuick] = useState(0);
  const [typed, setTyped] = useState('');
  const [showOutput, setShowOutput] = useState(false);

  const activeMode = APPROVAL_MODES[modeIndex];

  useEffect(() => {
    if (view !== 'impact') return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setTyped(COMMAND);
      setShowOutput(true);
      return undefined;
    }

    setTyped('');
    setShowOutput(false);
    let index = 0;
    let timer = 0;
    let revealTimer = 0;

    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        index += 1;
        setTyped(COMMAND.slice(0, index));
        if (index >= COMMAND.length) {
          window.clearInterval(timer);
          revealTimer = window.setTimeout(() => setShowOutput(true), 180);
        }
      }, 18);
    }, 180);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
      window.clearTimeout(revealTimer);
    };
  }, [view]);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    if (reduced || !fine) return undefined;

    let frame = 0;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty('--px', Math.max(-1, Math.min(1, px)).toFixed(3));
        el.style.setProperty('--py', Math.max(-1, Math.min(1, py)).toFixed(3));
      });
    };

    const onLeave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-scene pt-3 lg:pt-6" ref={sceneRef}>
      <div className="hero-scene-stage">
        <DependencyGraph />

        <div className="relative z-10 mx-auto flex w-full max-w-[630px] flex-col gap-3">
          <div className="dimension">m31a ink tui · live workbench</div>

          <div className="hero-terminal-stack w-full">
            <div className="hero-terminal-back" aria-hidden="true" />

            <div className="terminal-window hero-terminal">
              {/* Terminal titlebar with live view switcher */}
              <div className="terminal-titlebar flex-wrap gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="eb-tri" aria-hidden="true">
                    <span className="eb-dot eb-dot--green" />
                    <span className="eb-dot eb-dot--yellow" />
                    <span className="eb-dot eb-dot--cyan" />
                  </span>
                  <span className="ml-1 truncate font-mono text-[11px] text-foreground-muted">
                    ◆ M31A v{version}
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-md border border-border-dark bg-background-dark p-0.5 font-mono text-[10px]">
                  {[
                    { id: 'start', label: 'Start' },
                    { id: 'impact', label: '/impact' },
                    { id: 'space', label: '/space' },
                  ].map((tab) => {
                    const isActive = view === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setView(tab.id)}
                        aria-pressed={isActive}
                        className={`rounded-[4px] px-2 py-0.5 transition-colors ${
                          isActive
                            ? 'bg-surface-muted text-accent'
                            : 'text-foreground-subtle hover:text-foreground'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Authentic M31A Ink TUI Split Body */}
              {view === 'start' && (
                <div className="grid grid-cols-1 sm:min-h-[304px] sm:grid-cols-12">
                  {/* Left Main TUI Column */}
                  <div className="flex flex-col justify-between gap-4 p-4 sm:col-span-8 sm:border-r sm:border-border-dark">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                        <span className="text-accent">◆ M31A v{version}</span>
                        <span className="text-foreground-subtle">·</span>
                        <span className="text-foreground-muted">What can I help you build today?</span>
                      </div>

                      {/* Mode selector bar modeled on upstream start-screen.png */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-border-dark py-2 font-mono text-[10px]">
                        <div className="flex items-center gap-3">
                          {APPROVAL_MODES.map((m, idx) => {
                            const selected = idx === modeIndex;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => setModeIndex(idx)}
                                className="inline-flex items-center gap-1.5 transition-colors"
                                style={{ color: selected ? m.color : 'rgb(var(--foreground-subtle))' }}
                              >
                                <span aria-hidden="true">{selected ? '●' : '○'}</span>
                                <span>{m.label}</span>
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => setModeIndex((i) => (i + 1) % APPROVAL_MODES.length)}
                          className="text-foreground-subtle transition-colors hover:text-foreground"
                        >
                          Shift+Tab switch
                        </button>
                      </div>

                      <div className="font-mono text-[10px] text-foreground-subtle">
                        1 M31A.md · .m31a/.space/ · 49 skills
                      </div>

                      {/* Quick start actions modeled on start-screen.png */}
                      <div className="border-l-2 border-border-strong pl-2.5 space-y-1 font-mono text-[10px]">
                        <div className="text-foreground font-medium">▸ Quick start</div>
                        {QUICKSTART_ACTIONS.map((item, idx) => {
                          const isSelected = idx === selectedQuick;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() => setSelectedQuick(idx)}
                              className={`flex w-full items-baseline gap-2 rounded px-1.5 py-0.5 text-left transition-colors ${
                                isSelected ? 'bg-surface-dark' : 'hover:bg-surface-muted'
                              }`}
                            >
                              <span className="shrink-0 text-accent">{item.key}</span>
                              <span className="min-w-0 truncate text-foreground sm:shrink-0">{item.title}</span>
                              <span className="hidden min-w-0 truncate text-foreground-subtle md:inline">— {item.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1 font-mono text-[10px]">
                      <div className="text-foreground-subtle">
                        @file attach · /commands · !shell · /space · ? help
                      </div>
                      <div className="flex items-center gap-2 rounded border border-border-dark bg-surface-muted px-2.5 py-1.5 text-[11px]">
                        <span className="text-warning">❯</span>
                        <span className="truncate text-foreground-muted">
                          {QUICKSTART_ACTIONS[selectedQuick].desc}
                        </span>
                        <span
                          aria-hidden="true"
                          className="ml-auto inline-block h-[0.95em] w-[0.45em] bg-accent"
                          style={{ animation: 'caret-blink 1.1s steps(1, end) infinite' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right TUI Telemetry Sidebar modeled on start-screen.png */}
                  <div className="hidden bg-background-dark p-3.5 font-mono text-[10px] sm:col-span-4 sm:flex sm:flex-col sm:justify-between">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-border-dark pb-2">
                        <span className="text-accent">◆ M31A</span>
                        <span className="text-accent">NIM · key ✓</span>
                      </div>

                      <div className="space-y-0.5">
                        <div className="text-foreground-subtle">workspace</div>
                        <div className="text-foreground">~/M31A</div>
                        <div className="flex justify-between text-foreground-subtle">
                          <span>branch</span>
                          <span className="text-foreground">master</span>
                        </div>
                        <div className="flex justify-between text-foreground-subtle">
                          <span>sandbox</span>
                          <span className="text-accent">all tools</span>
                        </div>
                      </div>

                      <div className="space-y-0.5 border-t border-border-dark pt-2">
                        <div className="text-foreground-subtle">/model</div>
                        <div className="truncate text-foreground">nemotron-3-ultra-550b</div>
                        <div className="flex justify-between text-foreground-subtle">
                          <span>context</span>
                          <span className="tabular-nums text-foreground">0%</span>
                        </div>
                        <div className="flex justify-between text-foreground-subtle">
                          <span>session</span>
                          <span className="tabular-nums text-foreground-muted">67894301</span>
                        </div>
                      </div>

                      <div className="space-y-0.5 border-t border-border-dark pt-2">
                        <div className="text-foreground-subtle">api keys (3/6)</div>
                        {PROVIDERS_SIDEBAR.map((p) => (
                          <div key={p.name} className="flex items-center justify-between gap-2 whitespace-nowrap">
                            <span className={`truncate ${p.active ? 'text-foreground' : 'text-foreground-subtle'}`}>
                              {p.active ? '• ' : ''}{p.name}
                            </span>
                            <span className={`shrink-0 ${p.ok ? 'text-accent' : 'text-foreground-subtle'}`}>
                              {p.ok ? 'key ✓' : 'no key'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border-dark pt-2 text-[9px]">
                      <span style={{ color: activeMode.color }}>[{activeMode.tag}]</span>
                      <span className="tabular-nums text-foreground-subtle">0 tok</span>
                    </div>
                  </div>
                </div>
              )}

              {view === 'impact' && (
                <div className="terminal-content relative flex flex-col space-y-3 sm:min-h-[392px]">
                  <div className="flex items-start gap-2 font-mono text-[11px] sm:text-[12px]">
                    <span className="terminal-prompt shrink-0">$</span>
                    <span className="min-w-0 break-all text-foreground">
                      {typed}
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-[0.95em] w-[0.45em] translate-y-[0.13em] bg-accent"
                        style={{ animation: 'caret-blink 1.1s steps(1, end) infinite' }}
                      />
                    </span>
                  </div>

                  <div
                    aria-hidden={!showOutput}
                    className="space-y-3 font-mono text-[10px] transition-opacity duration-300 sm:text-[11px]"
                    style={{ opacity: showOutput ? 1 : 0 }}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-accent">
                        <span aria-hidden="true">◇</span>
                        <span>SemanticDependencyGraph</span>
                        <span className="text-foreground-subtle">· 2,418 files · 38ms</span>
                      </div>

                      <div className="border-t border-border-dark pt-2.5">
                        {IMPACT_NODES.map((node) => (
                          <div
                            key={node.depth}
                            className="flex items-baseline justify-between gap-2 py-1"
                          >
                            <span className="w-14 shrink-0 text-foreground-subtle sm:w-[4.5rem]">{node.depth}</span>
                            <span
                              className={`min-w-0 flex-1 truncate ${
                                node.role === 'redline'
                                  ? 'text-redline'
                                  : node.role === 'sage'
                                    ? 'text-accent'
                                    : 'text-foreground'
                              }`}
                            >
                              {node.file}
                            </span>
                            <span className="shrink-0 text-foreground-subtle">{node.meta}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-dark pt-2.5 text-foreground-subtle">
                      <span>
                        lcov <span className="text-foreground">68.4%</span> measured
                      </span>
                      <span className="text-accent">checkpoint #14 saved</span>
                    </div>
                  </div>
                </div>
              )}

              {view === 'space' && (
                <div className="terminal-content flex flex-col space-y-3 font-mono text-[11px] sm:min-h-[392px]">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-accent">
                      <span>◇ Engineering Workspace · .m31a/.space/</span>
                      <span className="text-foreground-subtle">m31a space status</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-t border-border-dark pt-2.5 text-[10px]">
                      <div className="rounded border border-border-dark bg-surface-muted p-2.5">
                        <div className="text-foreground-subtle">Specs &amp; ADRs</div>
                        <div className="mt-0.5 text-foreground">4 charters · 12 ADRs</div>
                      </div>
                      <div className="rounded border border-border-dark bg-surface-muted p-2.5">
                        <div className="text-foreground-subtle">Validation state</div>
                        <div className="mt-0.5 text-accent">fingerprints fresh ✓</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-border-dark pt-3 text-[10px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-accent">WP-04 · ClarificationHandoffRegistry</span>
                      <span className="shrink-0 text-accent">verified</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-warning">WP-05 · Provider-aware embedding routing</span>
                      <span className="shrink-0 text-warning">NEEDS_CLARIFICATION</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-foreground-muted">WP-06 · AppContainer fail-closed boundary</span>
                      <span className="shrink-0 text-foreground-subtle">queued</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer bar */}
              <div className="flex items-center justify-between gap-2 border-t border-border-dark bg-surface-dark px-4 py-2 font-mono text-[10px] text-foreground-subtle">
                <span style={{ color: activeMode.color }}>
                  ● {activeMode.tag}
                </span>
                <span className="hidden sm:inline">
                  <span className="keycap border-border-strong bg-surface-muted text-foreground-muted">⇧ tab</span>{' '}
                  cycle mode · <span className="keycap border-border-strong bg-surface-muted text-foreground-muted">⌘K</span> palette
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px] sm:mt-4">
            <div className="rounded-md border border-border bg-surface/90 px-3 py-2 backdrop-blur-sm">
              <div className="text-foreground-subtle">blast radius</div>
              <div className="mt-0.5 font-medium text-foreground tabular-nums">28 files · depth 6</div>
            </div>
            <div className="rounded-md border border-border bg-surface/90 px-3 py-2 backdrop-blur-sm">
              <div className="text-foreground-subtle">history v2</div>
              <div className="mt-0.5 font-medium text-foreground tabular-nums">checkpoint #14</div>
            </div>
            <div className="rounded-md border border-border bg-surface/90 px-3 py-2 backdrop-blur-sm">
              <div className="text-foreground-subtle">impact risk</div>
              <div className="mt-0.5 font-medium text-redline tabular-nums">12 / 100 · low</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
