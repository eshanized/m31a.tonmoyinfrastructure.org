import Section from '@/components/ui/Section';
import Badge from '@/components/ui/Badge';
import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';

export default function ExecutionWorkflow() {
  return (
    <Section id="workflow" spacing="default" background="soft">
      <div className="max-w-3xl mb-12 md:mb-16 animate-entrance stagger-1">
        <Badge variant="default" className="mb-4">
          Lifecycle Pipeline
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-foreground leading-[1.1] text-balance mb-4">
          From intent to verified execution.
        </h2>
        <p className="text-sm md:text-base text-foreground-muted leading-relaxed text-balance max-w-2xl">
          Every turn follows the same pipeline: understand the workspace, plan the change, act through approved tools, then verify the result.
        </p>
      </div>

      <AgentWorkflow />
    </Section>
  );
}