import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';

export default function ExecutionWorkflow() {
  return (
    <section id="workflow" className="w-full bg-background-soft border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-accent mb-3">
              03 · Lifecycle Pipeline
            </p>
            <h2 className="font-display font-medium text-foreground text-balance">
              From intent to verified execution
            </h2>
          </div>
          <p className="text-sm sm:text-base text-foreground-muted leading-relaxed text-pretty max-w-xl">
            Every turn follows the same deterministic pipeline: understand the repository and its dependency graph, plan the change, act through approved tools, and verify with tests and checkpoints.
          </p>
        </div>

        <AgentWorkflow />
      </div>
    </section>
  );
}
