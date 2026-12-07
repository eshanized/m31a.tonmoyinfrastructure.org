import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

const VIDEO_CHAPTERS = [
  { num: '01', time: '00:00', title: 'System complexity', detail: 'Direct callers, transitive depth, and statically linked test suites' },
  { num: '02', time: '00:18', title: 'Terminal-first TUI', detail: 'Launch with npx m31a or standalone OS-native packages in any repository' },
  { num: '03', time: '00:36', title: 'M31A Impact', detail: 'Static dependency graph and LCOV coverage before edits land' },
  { num: '04', time: '00:54', title: 'Controlled execution', detail: 'Four approval modes, History V2 branches, and local checkpoints' },
  { num: '05', time: '01:12', title: 'Extensible ecosystem', detail: 'MCP, SKILL.md, lifecycle hooks, ACP, hub schedules, and m31a remote' },
];

export default function Introduction() {
  return (
    <section id="introduction" className="w-full border-b border-border bg-background-soft">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Structural Chapter Index Rail */}
        <div className="lg:col-span-5 lg:border-r lg:border-border p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-mono text-accent">
              01 · Product Walkthrough
            </p>
            <h2 className="font-display font-medium text-foreground text-balance">
              See M31A in 90 seconds
            </h2>
            <p className="text-sm sm:text-base text-foreground-muted leading-relaxed text-pretty">
              One TypeScript core runtime powers the interactive Ink TUI, static impact analysis, headless CI automation, and Telegram remote sessions.
            </p>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {VIDEO_CHAPTERS.map((ch) => (
              <li key={ch.num} className="py-3.5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="text-xs font-mono text-accent tabular-nums pt-0.5 shrink-0">
                    {ch.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground">{ch.title}</div>
                    <p className="text-xs text-foreground-muted mt-0.5 leading-relaxed">
                      {ch.detail}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-foreground-subtle tabular-nums shrink-0 pt-0.5">
                  {ch.time}
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/architecture"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Explore monorepo architecture
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link
              href="/getting-started"
              className="text-xs font-mono text-foreground-muted hover:text-foreground transition-colors"
            >
              Quickstart →
            </Link>
          </div>
        </div>

        {/* Right: Edge-to-Edge Dark Cinema Stage */}
        <div className="lg:col-span-7 bg-[#06090e] text-[#edf3f8] p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-5 border-t lg:border-t-0 border-[#1e2938]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#99a9bd]">
            <span className="inline-flex items-center gap-2 text-[#edf3f8]">
              <Play className="w-4 h-4 text-[#8ccf7e]" strokeWidth={1.5} aria-hidden="true" />
              M31A Product Walkthrough
            </span>
            <span className="tabular-nums text-[#6c7d94]">01:30 · 1920 × 1080</span>
          </div>

          <div className="relative w-full rounded-[10px] overflow-hidden border border-[#1e2938] bg-[#06090e] aspect-video">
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

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#99a9bd]">
            <span>Covers /impact explain, approval modes, History V2, and m31a remote</span>
            <Link
              href="/features"
              className="text-[#8ccf7e] hover:underline inline-flex items-center gap-1.5"
            >
              Browse capabilities
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
