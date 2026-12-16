import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';

const VIDEO_CHAPTERS = [
  { num: '01', time: '00:00', title: 'System complexity', detail: 'Direct callers, transitive depth, and statically linked test suites' },
  { num: '02', time: '00:18', title: 'Terminal-first TUI', detail: 'Launch with npx m31a or native .msi, .exe, .dmg, .deb, .rpm, and Arch packages' },
  { num: '03', time: '00:36', title: 'M31A Impact & /space', detail: 'Static dependency graph, LCOV hits, and Engineering Workspace artifacts' },
  { num: '04', time: '00:54', title: 'Controlled execution', detail: 'Four approval modes, explicit clarifications, History V2, and OpenCode resume' },
  { num: '05', time: '01:12', title: 'Extensible ecosystem', detail: 'MCP, SKILL.md, lifecycle hooks, ACP, native LSP, and m31a remote' },
];

export default function Introduction() {
  return (
    <section id="introduction" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="02"
          label="walkthrough / 01:30"
          title="See M31A in 90 seconds"
          description="One TypeScript core runtime powers the interactive Ink TUI, static impact analysis, Engineering Workspace, headless CI automation, and Telegram remote sessions."
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-8">
            <div className="ticked overflow-hidden rounded-large border border-border-dark bg-background-dark">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-dark bg-[rgb(var(--surface-dark))] px-4 py-2.5 font-mono text-[10px] text-foreground-subtle">
                <span className="inline-flex items-center gap-2 text-foreground">
                  <Play className="h-3 w-3 text-signal" strokeWidth={1.5} aria-hidden="true" />
                  m31a product walkthrough
                </span>
                <span className="tabular-nums">01:30 · 1920 × 1080</span>
              </div>

              <div className="relative aspect-video w-full bg-background-dark">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/m31a-tui-preview.webp"
                  className="h-full w-full object-cover"
                  aria-label="M31A product walkthrough video"
                >
                  <source src="/videos/intro.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-dark bg-[#161c1f] px-4 py-2.5 font-mono text-[10px] text-foreground-subtle">
                <span className="inline-flex items-center gap-2">
                  <span className="status-dot" aria-hidden="true" />
                  captured from the Ink terminal UI
                </span>
                <span className="hidden sm:inline">covers /impact · /space · approvals · history v2 · remote</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <span className="mono-label">chapters</span>
                <span className="coordinate">transmission log</span>
              </div>

              <ol className="relative ml-2 divide-y divide-border border-l border-border pl-6">
                {VIDEO_CHAPTERS.map((ch) => (
                  <li key={ch.num} className="group relative flex items-start justify-between gap-4 py-3">
                    <span aria-hidden="true" className="absolute -left-[29px] top-4 h-2 w-2 rounded-full bg-everblush-green ring-4 ring-everblush-green/15" />
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="shrink-0 pt-0.5 font-mono text-[10px] tabular-nums text-accent">
                        {ch.num}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-foreground transition-colors group-hover:text-accent">
                          {ch.title}
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-foreground-muted">
                          {ch.detail}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 pt-0.5 font-mono text-[10px] tabular-nums text-foreground-subtle">
                      {ch.time}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <Link
                href="/architecture"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Explore architecture
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                href="/getting-started"
                className="font-mono text-[10px] text-foreground-muted transition-colors hover:text-foreground"
              >
                quickstart →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
