import Section from '@/components/ui/Section';
import SecurityArchitecture from '@/components/demonstrations/SecurityArchitecture';

export default function SecuritySection() {
  return (
    <Section id="security" spacing="default" background="soft">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Containment
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          Autonomy with boundaries
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          M31A layers workspace trust, four approval modes, policy rules, hooks, and optional Seatbelt or container sandboxing around every tool call.
        </p>
      </div>

      <SecurityArchitecture />
    </Section>
  );
}
