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
    <Reveal className={`pb-8 md:pb-10 ${className}`}>
      {(index || label) && (
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-foreground-subtle">
          {index && <span className="font-mono tabular-nums">{index}</span>}
          {index && label && <span aria-hidden="true">/</span>}
          {label && <span className="font-mono">{label}</span>}
        </div>
      )}
      <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-foreground text-balance sm:text-[2.5rem] sm:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-foreground-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </Reveal>
  );
}
