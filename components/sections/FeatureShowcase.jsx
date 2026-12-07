import {
  FileCode2,
  Send,
  Package,
  Layers,
  ArrowRight,
} from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';

export default function FeatureShowcase() {
  return (
    <Section id="features" spacing="default" background="surface">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Core Engines
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Built for real codebases
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Static dependency analysis, multi-provider inference, branch-aware checkpoints, and strict sandboxing work identically across the TUI, headless CI, and Telegram remote control.
        </p>
      </div>

      <div className="space-y-6">
        <div className="card p-5 md:p-8 flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          <div className="flex-1 min-w-0 space-y-4">
            <Badge variant="accent" size="sm">
              @m31a/core · impact &amp; tools
            </Badge>
            <h3 className="font-display font-medium text-foreground">
              Explore, analyze impact, and patch safely
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              Search with ripgrep, trace direct and transitive callers with M31A Impact, map LCOV test coverage onto affected symbols, and apply structured patches.
            </p>
            <div className="p-4 rounded-[8px] bg-surface-muted border border-border text-sm space-y-1">
              <span className="font-medium text-foreground block">Blast radius before edits</span>
              <p className="text-foreground-muted">
                TypeScript AST, JSON manifest, and Python lexical parsing run locally — even in read-only plan mode.
              </p>
            </div>
            <a
              href={siteConfig.links.impactGuide}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read M31A Impact guide
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <div className="w-full lg:w-[46%] min-w-0 terminal-window p-4 font-mono text-xs text-[#eef0f5] overflow-x-auto">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#252c3b] text-[#a3a9b8]">
              <span>/impact file about.ts</span>
              <span className="text-[#ef5343] tabular-nums">MEDIUM · 34/100</span>
            </div>
            <div className="space-y-1.5">
              <div className="text-[#eef0f5]">target   acp/commands/about.ts</div>
              <div className="text-[#a3a9b8]">depth 1  acpCommandHandler.ts (direct caller)</div>
              <div className="text-[#a3a9b8]">depth 2  acpSession.ts (27 transitive)</div>
              <div className="text-[#4cc38a]">lcov     42.85% measured across 28 files</div>
            </div>
          </div>
        </div>

        <div className="card p-5 md:p-8 flex flex-col lg:flex-row-reverse items-center gap-6 lg:gap-8">
          <div className="flex-1 min-w-0 space-y-4">
            <Badge variant="default" size="sm">
              @m31a/core · History V2
            </Badge>
            <h3 className="font-display font-medium text-foreground">
              Branch-aware sessions and checkpoints
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              History V2 stores conversation branches in SQLite with full-text search, automatic context compression, and non-destructive rewind when direction changes.
            </p>
            <div className="p-4 rounded-[8px] bg-surface-muted border border-border text-sm space-y-1">
              <span className="font-medium text-foreground block">Recovery without re-explaining</span>
              <p className="text-foreground-muted">
                Inspect sessions with /resume, branch conversations with /rewind, or continue from the CLI with m31a --resume latest.
              </p>
            </div>
            <a
              href={`${siteConfig.links.docs}docs/concepts/context-lifecycle`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read the context lifecycle guide
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <div className="w-full lg:w-[46%] min-w-0 terminal-window p-4 font-mono text-xs text-[#eef0f5] overflow-x-auto">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#252c3b] text-[#a3a9b8]">
              <span>/resume · History V2</span>
              <span className="text-[#7a8296]">SQLite FTS</span>
            </div>
            <div className="space-y-2">
              <div className="p-2.5 rounded-[6px] bg-[#11141c] border border-[#252c3b]">
                <div className="flex justify-between text-[#eef0f5] font-medium">
                  <span>Compaction</span>
                  <span className="text-[#4cc38a]">goals preserved</span>
                </div>
                <div className="text-xs text-[#a3a9b8] mt-1">
                  Decisions and modified files kept; older turns summarized.
                </div>
              </div>
              <div className="p-2.5 rounded-[6px] bg-[#11141c] border border-[#252c3b]">
                <div className="flex justify-between text-[#eef0f5]">
                  <span>Branch &amp; rewind</span>
                  <span className="tabular-nums text-[#a3a9b8]">/rewind → turn 12</span>
                </div>
                <div className="text-xs text-[#a3a9b8] mt-1">
                  Resume latest with m31a --resume latest.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-5 md:p-8 flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          <div className="flex-1 min-w-0 space-y-4">
            <Badge variant="default" size="sm">
              @m31a/core · multi-provider &amp; web
            </Badge>
            <h3 className="font-display font-medium text-foreground">
              Four built-in providers plus web retrieval
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xl">
              Switch between NVIDIA NIM, Groq, OpenRouter, TokenRouter, and custom OpenAI-compatible endpoints mid-session via /model. Enable Exa web search and optional Lightpanda JavaScript rendering for documentation pages.
            </p>
            <div className="p-4 rounded-[8px] bg-surface-muted border border-border text-sm space-y-1">
              <span className="font-medium text-foreground block">Protected web fetching</span>
              <p className="text-foreground-muted">
                Lightpanda runs externally with private-network blocking, robots.txt enforcement, and disabled telemetry.
              </p>
            </div>
            <a
              href={`${siteConfig.links.docs}docs/getting-started/authentication`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Read provider &amp; auth guide
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <div className="w-full lg:w-[46%] min-w-0 terminal-window p-4 font-mono text-xs text-[#eef0f5] overflow-x-auto">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#252c3b] text-[#a3a9b8]">
              <span>m31a models providers</span>
              <span className="text-[#4cc38a]">4 built-in</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="text-[#eef0f5]">• NVIDIA NIM     NVIDIA_API_KEY (default)</div>
              <div className="text-[#a3a9b8]">• Groq           GROQ_API_KEY</div>
              <div className="text-[#a3a9b8]">• OpenRouter     OPENROUTER_API_KEY</div>
              <div className="text-[#a3a9b8]">• TokenRouter    TOKENROUTER_API_KEY</div>
              <div className="text-[#7a8296]">• Web Search     EXA_API_KEY + Lightpanda</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <Card variant="default" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <Layers className="w-4 h-4 text-foreground-muted" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-xs font-mono text-foreground-subtle">@m31a/core</span>
            </div>
            <h4 className="font-medium text-foreground mb-1">MCP Servers</h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Connect external tools, resources, and prompts through the Model Context Protocol.
            </p>
          </Card>

          <Card variant="default" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <FileCode2 className="w-4 h-4 text-foreground-muted" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-xs font-mono text-foreground-subtle">@m31a/core</span>
            </div>
            <h4 className="font-medium text-foreground mb-1">Skills &amp; Hooks</h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Group active SKILL.md workflows in the UI and automate lifecycle events with JSON hooks.
            </p>
          </Card>

          <Card variant="default" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <Send className="w-4 h-4 text-foreground-muted" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-xs font-mono text-foreground-subtle">m31a remote</span>
            </div>
            <h4 className="font-medium text-foreground mb-1">Telegram Remote</h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Approve edits and inspect sessions from Telegram via serverless or self-hosted relay.
            </p>
          </Card>

          <Card variant="default" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <Package className="w-4 h-4 text-foreground-muted" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-xs font-mono text-foreground-subtle">SEA Native</span>
            </div>
            <h4 className="font-medium text-foreground mb-1">OS Installers</h4>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Native .pkg, .dmg, .deb, .rpm, Arch, and .exe packages with no Node.js required.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
