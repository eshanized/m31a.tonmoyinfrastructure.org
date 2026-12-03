import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import SecurityArchitecture from '@/components/demonstrations/SecurityArchitecture';

export default function SecuritySection() {
  return (
    <Section id="security" spacing="default" background="soft">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Containment
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          Autonomy with boundaries.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          A capable agent needs clear boundaries. M31A layers workspace trust, approval modes, policy rules, hooks, and optional sandboxing around every tool call.
        </p>
      </div>

      <SecurityArchitecture />
    </Section>
  );
}