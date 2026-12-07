import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';

const VIDEO_CHAPTERS = [
  { num: '01', title: 'System complexity', detail: 'Direct callers, transitive depth, and statically linked test suites' },
  { num: '02', title: 'Terminal-first TUI', detail: 'Launch with npx m31a or standalone OS-native packages in any repository' },
  { num: '03', title: 'M31A Impact', detail: 'Static dependency graph and LCOV coverage before edits land' },
  { num: '04', title: 'Controlled execution', detail: 'Four approval modes, History V2 branches, and local checkpoints' },
  { num: '05', title: 'Extensible ecosystem', detail: 'MCP, SKILL.md, lifecycle hooks, ACP, hub schedules, and m31a remote' },
];

export default function Introduction() {
  return (
    <Section id="introduction" spacing="default" background="soft">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-accent mb-3">
            01 · Product Walkthrough
          </p>
          <h2 className="font-display font-medium text-foreground text-balance mb-3">
            See M31A in 90 seconds
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed text-pretty">
            One TypeScript core runtime powers the interactive Ink TUI, static impact analysis, headless CI automation, and Telegram remote sessions — shipped via npm or standalone OS-native installers.
          </p>
        </div>

        <Link
          href="/architecture"
          className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5 shrink-0"
        >
          Explore monorepo architecture
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Video showcase */}
        <Card variant="terminal" className="lg:col-span-7 flex flex-col justify-between p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#1e2938] text-xs font-mono text-[#99a9bd]">
            <span className="inline-flex items-center gap-2 text-[#edf3f8]">
              <Play className="w-4 h-4 text-[#2dd4bf]" strokeWidth={1.5} aria-hidden="true" />
              M31A Product Walkthrough
            </span>
            <span className="tabular-nums text-[#6c7d94]">01:30 · 1080p</span>
          </div>

          <div className="relative w-full rounded-[8px] overflow-hidden border border-[#1e2938] bg-[#06090e] aspect-video">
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

          <div className="mt-4 pt-3 border-t border-[#1e2938] flex flex-wrap items-center justify-between gap-3 text-xs text-[#99a9bd]">
            <span>Covers /impact explain, approval modes, History V2, and m31a remote</span>
            <Link
              href="/getting-started"
              className="text-[#edf3f8] hover:text-[#2dd4bf] font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              Quickstart guide
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </Card>

        {/* Chapter index */}
        <Card variant="default" className="lg:col-span-5 p-5 md:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
              <h3 className="text-base font-medium text-foreground">
                Inside the walkthrough
              </h3>
              <span className="text-xs font-mono text-foreground-subtle tabular-nums">5 chapters</span>
            </div>

            <ol className="divide-y divide-border">
              {VIDEO_CHAPTERS.map((ch) => (
                <li key={ch.num} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                  <span className="text-xs font-mono text-accent tabular-nums pt-0.5 shrink-0">
                    {ch.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground">{ch.title}</div>
                    <p className="text-xs text-foreground-muted mt-0.5 leading-relaxed">
                      {ch.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-foreground-subtle">
              @m31a/core · @m31a/cli
            </span>
            <Link
              href="/features"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Browse all capabilities
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </div>
    </Section>
  );
}
