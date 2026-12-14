import Reveal from '@/components/fx/Reveal';

export default function SectionHeading({
  index,
  label,
  title,
  description,
  action = null,
  className = '',
  titleClassName = '',
  align = 'split',
}) {
  return (
    <Reveal
      className={`flex flex-col gap-6 border-b border-border pb-7 md:pb-8 ${
        align === 'split' ? 'md:flex-row md:items-end md:justify-between' : ''
      } ${className}`}
    >
      <div className="min-w-0 max-w-3xl">
        <p className="section-index">
          <b>{index}</b>
          <span aria-hidden="true" className="text-border-strong">/</span>
          <span>{label}</span>
        </p>
        <h2 className={`mt-5 text-balance ${titleClassName}`}>{title}</h2>
      </div>

      {(description || action) && (
        <div className={`flex flex-col gap-4 ${align === 'split' ? 'md:max-w-md md:items-end md:text-right' : 'max-w-2xl'}`}>
          {description && (
            <p className="text-pretty text-sm leading-relaxed text-foreground-muted sm:text-[15px]">
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </Reveal>
  );
}
