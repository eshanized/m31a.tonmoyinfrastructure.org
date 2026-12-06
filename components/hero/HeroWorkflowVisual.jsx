import {
  CheckCircle2,
  ClipboardList,
  FileDiff,
  FolderSearch,
  ShieldCheck,
} from 'lucide-react';

const stages = [
  { step: '01', title: 'Understand the codebase', description: 'Inspect project structure, dependencies, and the conventions already in use.', label: 'Explore', icon: FolderSearch },
  { step: '02', title: 'Plan before changing', description: 'Break the request into concrete steps you can inspect before work begins.', label: 'Plan', icon: ClipboardList },
  { step: '03', title: 'Review every patch', description: 'Apply focused edits through approval controls instead of hiding changes.', label: 'Change', icon: FileDiff },
  { step: '04', title: 'Verify and checkpoint', description: 'Run the project checks and preserve a recovery point for the session.', label: 'Verify', icon: CheckCircle2 },
];

export default function HeroWorkflowVisual() {
  return (
    <section
      aria-label="M31A workflow overview"
      className="relative isolate w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_80px_-36px_rgba(15,23,42,0.32)]"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: 'radial-gradient(circle at 86% 0%, rgba(99, 102, 241, 0.13), transparent 42%)' }}
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent-subtle text-accent">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground-subtle">M31A / execution model</p>
            <p className="mt-0.5 text-sm font-medium text-foreground">From intent to verified change</p>
          </div>
        </div>
        <span className="badge badge-sm badge-accent shrink-0">Four deliberate stages</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {stages.map(({ step, title, description, label, icon: Icon }) => (
            <article key={step} className="min-w-0 rounded-xl border border-border bg-background/75 p-4 transition-colors hover:border-border-strong sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium tracking-wider text-foreground-subtle">{step} / 04</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">{label}</p>
              <h3 className="mt-1 text-sm font-semibold leading-snug text-foreground sm:text-base">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-foreground-muted sm:text-[13px]">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-3 flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-muted/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">You remain in control.</p>
              <p className="mt-1 text-xs leading-relaxed text-foreground-muted">Reviewable diffs, explicit approvals, and recoverable checkpoints are part of the workflow.</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-x-4 gap-y-2 text-[11px] text-foreground-subtle">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />Visible changes</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />Test runs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
