import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';

const VIDEO_CHAPTERS = [
  { num: '01', time: '00:00', title: 'System complexity', detail: 'Direct callers, transitive depth, and statically linked test suites' },
  { num: '02', time: '00:18', title: 'Terminal-first TUI', detail: 'Launch with npx m31a or native .msi, .exe, .dmg, .deb, .rpm, and Arch packages' },
  { num: '03', time: '00:36', title: 'M31A Impact analysis', detail: 'Static dependency graph, blast-radius risk scoring, and LCOV line hits' },
  { num: '04', time: '00:54', title: 'Controlled execution', detail: 'Four approval modes, explicit clarifications, History V2, and OpenCode resume' },
  { num: '05', time: '01:12', title: 'Extensible ecosystem', detail: 'MCP, SKILL.md, lifecycle hooks, ACP, native LSP, and m31a remote' },
];

export default function Introduction() {
  return (
    <section id="introduction" className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-24 lg:px-10">
        <SectionHeading
          index="02"
          label="walkthrough / 01:30"
          title="See M31A in 90 seconds"
          description="One TypeScript core runtime powers the interactive Ink TUI, static impact analysis, headless CI automation, and Telegram remote sessions."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-[22px] border border-border bg-[#111113] shadow-[0_24px_60px_-32px_rgba(17,17,17,0.22)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272a] bg-[#18181b] px-4 py-3 font-mono text-[11px] text-[#a1a1aa]">
                <span className="inline-flex items-center gap-2 text-[#f4f4f5]">
                  <Play className="h-3.5 w-3.5 text-[#f4f4f5]" strokeWidth={1.6} aria-hidden="true" />
                  M31A product walkthrough
                </span>
                <span className="tabular-nums">01:30 · 1920 × 1080</span>
              </div>

              <div className="relative aspect-video w-full bg-[#111113]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/start-screen.png"
                  className="h-full w-full object-cover"
                  aria-label="M31A product walkthrough video"
                >
                  <source src="/videos/features.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#27272a] bg-[#141416] px-4 py-3 font-mono text-[11px] text-[#a1a1aa]">
                <span className="inline-flex items-center gap-2">
                  <span className="status-dot" aria-hidden="true" />
                  Captured from the Ink terminal UI
                </span>
                <span className="hidden sm:inline">/impact · approvals · history v2 · remote</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="flex min-w-0 flex-col justify-between gap-6 rounded-[22px] border border-border bg-surface-muted p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[11px] font-medium text-foreground">Chapters</span>
                <span className="font-mono text-[11px] text-foreground-subtle">01:30</span>
              </div>

              <ol className="divide-y divide-border">
                {VIDEO_CHAPTERS.map((ch) => (
                  <li key={ch.num} className="group flex items-start justify-between gap-4 py-3.5">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-foreground-subtle">
                        {ch.num}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                          {ch.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-foreground-muted">
                          {ch.detail}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-foreground-subtle">
                      {ch.time}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <Link
                href="/architecture"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                Explore architecture
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link
                href="/getting-started"
                className="font-mono text-[11px] text-foreground-muted transition-colors hover:text-foreground"
              >
                Quickstart →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
