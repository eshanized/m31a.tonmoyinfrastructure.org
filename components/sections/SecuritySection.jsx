import SecurityArchitecture from '@/components/demonstrations/SecurityArchitecture';

export default function SecuritySection() {
  return (
    <section id="security" className="w-full bg-background-soft border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-accent mb-3">
              05 · Containment
            </p>
            <h2 className="font-display font-medium text-foreground text-balance">
              Autonomy with boundaries
            </h2>
          </div>
          <p className="text-sm sm:text-base text-foreground-muted leading-relaxed text-pretty max-w-xl">
            M31A layers workspace trust, four approval modes, policy rules, hooks, and optional Seatbelt or container sandboxing around every tool call.
          </p>
        </div>

        <SecurityArchitecture />
      </div>
    </section>
  );
}
