'use client';

import { useEffect, useRef, useState } from 'react';

const COMMAND = 'm31a "/impact explain src/commands/about.ts"';

const NODES = [
  { depth: 'target', file: 'about.ts', meta: 'risk 12/100', accent: true },
  { depth: 'depth 1', file: 'acpCommandHandler.ts', meta: '1 caller', accent: false },
  { depth: 'depth 2', file: 'acpSession.ts', meta: '27 callers', accent: false },
  { depth: 'depth 6', file: 'm31a.tsx', meta: 'entrypoint', accent: false },
];

function Reticle() {
  return (
    <svg className="hero-reticle" viewBox="0 0 640 640" fill="none" aria-hidden="true">
      <circle cx="320" cy="320" r="212" stroke="currentColor" strokeWidth="1" />
      <circle cx="320" cy="320" r="284" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
      <circle cx="320" cy="320" r="318" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="320" x2="640" y2="320" stroke="currentColor" strokeWidth="1" />
      <line x1="320" y1="0" x2="320" y2="640" stroke="currentColor" strokeWidth="1" />
      <line x1="120" y1="120" x2="160" y2="160" stroke="currentColor" strokeWidth="1" />
      <line x1="520" y1="520" x2="480" y2="480" stroke="currentColor" strokeWidth="1" />
      <circle cx="320" cy="320" r="3" fill="currentColor" className="reticle-strong" />
      <circle cx="108" cy="320" r="2" fill="currentColor" />
      <circle cx="532" cy="320" r="2" fill="currentColor" />
      <circle cx="320" cy="38" r="2" fill="currentColor" />
      <circle cx="320" cy="602" r="2" fill="currentColor" />
    </svg>
  );
}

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
  { x: 250, y: 70, label: 'depth 1' },
  { x: 250, y: 310, label: 'depth 3' },
  { x: 430, y: 62, label: 'depth 2' },
  { x: 430, y: 190, label: '27 callers' },
  { x: 560, y: 130, label: 'entrypoint' },
  { x: 560, y: 262, label: 'tests linked' },
];

function DependencyGraph() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-accent"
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
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
          className="draw-line"
          style={{ '--draw-delay': `${i * 180}ms` }}
        />
      ))}
      {GRAPH_PATHS.map((d) => (
        <path key={`flow-${d}`} d={d} stroke="currentColor" strokeWidth="1.4" opacity="0.55" className="flow-line" />
      ))}
      {GRAPH_NODES.map((node) => (
        <g key={`${node.x}-${node.y}`}>
          <circle cx={node.x} cy={node.y} r="4" fill="rgb(var(--surface))" stroke="currentColor" strokeWidth="1.2" />
          <circle cx={node.x} cy={node.y} r="1.6" fill="currentColor" className="node-pulse" />
          <text
            x={node.x >= 430 ? node.x - 10 : node.x + 10}
            y={node.y - 8}
            textAnchor={node.x >= 430 ? 'end' : 'start'}
            fontSize="10"
            style={{ fill: 'rgb(var(--foreground-subtle))', fontFamily: 'var(--font-mono)' }}
          >
            {node.label}
          </text>
        </g>
      ))}
      <circle cx="64" cy="190" r="6" fill="none" stroke="rgb(255 107 97)" strokeWidth="1.4" />
      <circle cx="64" cy="190" r="2.4" fill="rgb(255 107 97)" className="node-pulse" />
      <text x="64" y="172" fontSize="10" textAnchor="middle" style={{ fill: 'rgb(var(--redline))', fontFamily: 'var(--font-mono)' }}>
        target
      </text>
      <line x1="64" y1="352" x2="560" y2="352" stroke="rgb(var(--border-strong))" strokeWidth="1" />
      <line x1="64" y1="346" x2="64" y2="358" stroke="rgb(var(--border-strong))" strokeWidth="1" />
      <line x1="560" y1="346" x2="560" y2="358" stroke="rgb(var(--border-strong))" strokeWidth="1" />
      <text x="312" y="344" fontSize="10" textAnchor="middle" style={{ fill: 'rgb(var(--foreground-subtle))', fontFamily: 'var(--font-mono)' }}>
        28 files · depth 6
      </text>
    </svg>
  );
}

export default function HeroScene() {
  const sceneRef = useRef(null);
  const [typed, setTyped] = useState('');
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setTyped(COMMAND);
      setShowOutput(true);
      return undefined;
    }

    let index = 0;
    let timer = 0;

    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        index += 1;
        setTyped(COMMAND.slice(0, index));
        if (index >= COMMAND.length) {
          window.clearInterval(timer);
          window.setTimeout(() => setShowOutput(true), 260);
        }
      }, 22);
    }, 620);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, []);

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
    <div className="hero-scene" ref={sceneRef}>
      <Reticle />

      <div className="hero-scene-stage">
        <DependencyGraph />
        <div className="hero-orbit" style={{ '--orbit-size': '94%', '--orbit-speed': '72s' }}>
          <div className="hero-orbit-runner hero-orbit-runner--reverse">
            <span className="hero-orbit-dot" />
          </div>
        </div>
        <div
          className="hero-orbit hero-orbit--dashed"
          style={{ '--orbit-size': '77%', '--orbit-speed': '48s' }}
        >
          <div className="hero-orbit-runner">
            <span className="hero-orbit-dot" style={{ background: 'rgb(var(--foreground) / 0.55)' }} />
          </div>
        </div>

        <div className="flex w-full max-w-[570px] flex-col gap-3">
          <div className="dimension">semantic dependency graph · elevation a–a</div>
          <div className="hero-terminal-stack">
          <div className="hero-terminal-back" aria-hidden="true" />

          <div className="terminal-window hero-terminal">
            <div className="terminal-titlebar">
              <div className="flex min-w-0 items-center gap-2">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="ml-2 truncate font-mono text-[11px] text-[#7d94b3]">
                  m31a · impact
                </span>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[10px] text-[#e57474] sm:flex">
                <span className="status-dot" />
                read-only
              </span>
            </div>

            <div className="terminal-content relative space-y-3">
              <div className="flex items-start gap-2 font-mono text-[11px] sm:text-[12px]">
                <span className="terminal-prompt shrink-0">$</span>
                <span className="min-w-0 break-all text-[#e8f0ff]">
                  {typed}
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-[0.95em] w-[0.45em] translate-y-[0.13em] bg-[#e57474]"
                    style={{ animation: 'caret-blink 1.1s steps(1, end) infinite' }}
                  />
                </span>
              </div>

              <div
                aria-hidden={!showOutput}
                className="space-y-2.5 font-mono text-[10px] transition-opacity duration-500 sm:text-[11px]"
                style={{ opacity: showOutput ? 1 : 0 }}
              >
                <div className="flex items-center gap-2 text-[#e57474]">
                  <span aria-hidden="true">◇</span>
                  <span>SemanticDependencyGraph</span>
                  <span className="text-[#7d94b3]">· 2,418 files · 38ms</span>
                </div>

                <div className="border-t border-[#1b3454] pt-2.5">
                  {NODES.map((node) => (
                    <div
                      key={node.depth}
                      className="flex items-baseline justify-between gap-2 py-1"
                    >
                      <span className="w-14 shrink-0 text-[#7d94b3] sm:w-[4.5rem]">{node.depth}</span>
                      <span
                        className={`min-w-0 flex-1 truncate ${node.accent ? 'text-[#e57474]' : 'text-[#e8f0ff]'}`}
                      >
                        {node.file}
                      </span>
                      <span className="shrink-0 text-[#7d94b3]">{node.meta}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1b3454] pt-2.5 text-[#7d94b3]">
                  <span>
                    lcov <span className="text-[#e8f0ff]">68.4%</span> measured
                  </span>
                  <span className="text-[#e57474]">checkpoint #14 saved</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#1b3454] bg-[#0a1a30] px-4 py-2 font-mono text-[10px] text-[#7d94b3]">
              <span>plan · no writes</span>
              <span className="hidden sm:inline">
                <span className="keycap border-[#2b4d78] bg-[#112a47] text-[#9fb3cc]">⇧ tab</span>{' '}
                approve
              </span>
            </div>
          </div>

          <div className="hero-chip hero-chip--a">
            <span>blast radius</span>
            <strong>28 files · depth 6</strong>
          </div>
          <div className="hero-chip hero-chip--b">
            <span>history v2</span>
            <strong>checkpoint #14</strong>
          </div>
          <div className="hero-chip hero-chip--c">
            <span>risk</span>
            <strong className="text-redline">12 / 100 · low</strong>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
