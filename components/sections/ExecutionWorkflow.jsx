import Section from '@/components/ui/Section';
import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';

export default function ExecutionWorkflow() {
  return (
    <Section id="workflow" spacing="default" background="soft">
      <div className="max-w-3xl mb-10 md:mb-12">
        <p className="text-xs font-mono text-foreground-subtle mb-3">
          Lifecycle Pipeline
        </p>
        <h2 className="font-display font-medium text-foreground text-balance mb-4">
          From intent to verified execution
        </h2>
        <p className="text-base text-foreground-muted leading-relaxed text-pretty max-w-2xl">
          Every turn follows the same deterministic pipeline: understand the repository and its dependency graph, plan the change, act through approved tools, and verify with tests and checkpoints.
        </p>
      </div>

      <AgentWorkflow />
    </Section>
  );
}
