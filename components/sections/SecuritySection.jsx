import SecurityArchitecture from '@/components/demonstrations/SecurityArchitecture';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';

export default function SecuritySection() {
  return (
    <section id="security" className="w-full border-b border-border bg-background-soft">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="06"
          label="containment / defence in depth"
          title="Autonomy with boundaries"
          description="M31A layers workspace trust, four approval modes, policy rules, hooks, and optional Seatbelt or container sandboxing around every tool call."
        />

        <Reveal className="mt-8 md:mt-10">
          <SecurityArchitecture />
        </Reveal>
      </div>
    </section>
  );
}
