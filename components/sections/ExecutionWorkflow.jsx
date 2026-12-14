import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';

export default function ExecutionWorkflow() {
  return (
    <section id="workflow" className="w-full border-b border-border bg-background-soft">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="04"
          label="lifecycle / pipeline"
          title="From intent to verified execution"
          description="Every turn follows the same deterministic pipeline: understand the repository and its dependency graph, plan the change, act through approved tools, and verify with tests and checkpoints."
        />

        <Reveal className="mt-8 md:mt-10">
          <AgentWorkflow />
        </Reveal>
      </div>
    </section>
  );
}
