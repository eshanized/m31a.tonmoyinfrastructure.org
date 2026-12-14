import Reveal from '@/components/fx/Reveal';

export default function SectionHeading({
  index,
  label,
  title,
  description,
  action = null,
  className = '',
}) {
  return (
    <Reveal className={`border-b border-border pb-8 md:pb-10 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent-subtle/60 px-2.5 py-1 font-mono text-[11px] tabular-nums text-accent">
          {index}
        </span>
        <span className="font-mono text-[11px] tracking-[0.08em] text-foreground-subtle">
          {label}
        </span>
        <span aria-hidden="true" className="eb-tri ml-auto">
          <span className="eb-dot eb-dot--red" />
          <span className="eb-dot eb-dot--yellow" />
          <span className="eb-dot eb-dot--green" />
        </span>
      </div>
      <h2 className="mt-6 max-w-3xl text-balance">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-foreground-muted sm:text-[15px]">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </Reveal>
  );
}
