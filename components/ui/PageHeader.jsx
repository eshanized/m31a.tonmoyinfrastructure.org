import Container from './Container';

/**
 * Unified editorial header band used across all M31A subpages.
 * Provides consistent observatory surface framing, subtle geometric hairline coordinates,
 * and optional badges, actions, or telemetry summary slots.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  badges = null,
  actions = null,
  aside = null,
  children = null,
}) {
  return (
    <header className="relative w-full overflow-hidden bg-background-soft border-b border-border py-12 md:py-16">
      {/* Subtle architectural coordinate hairlines on the right */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 max-w-[520px] opacity-35 dark:opacity-25 text-border-strong"
        viewBox="0 0 520 320"
        fill="none"
      >
        <circle cx="400" cy="160" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="400" cy="160" r="185" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="400" cy="160" r="250" stroke="currentColor" strokeWidth="1" />
        <line x1="140" y1="160" x2="520" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="400" y1="0" x2="400" y2="320" stroke="currentColor" strokeWidth="1" />
        <circle cx="400" cy="160" r="4" className="fill-accent" />
      </svg>

      <Container size="default" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className={aside ? 'lg:col-span-8 min-w-0' : 'lg:col-span-10 min-w-0 max-w-3xl'}>
            {badges && <div className="flex flex-wrap items-center gap-2 mb-4">{badges}</div>}

            {eyebrow && (
              <p className="text-xs font-mono text-accent mb-3">
                {eyebrow}
              </p>
            )}

            <h1 className="font-display font-medium text-foreground text-balance">
              {title}
            </h1>

            {description && (
              <p className="mt-4 text-base md:text-lg text-foreground-muted leading-relaxed text-pretty max-w-2xl">
                {description}
              </p>
            )}

            {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {aside && <div className="lg:col-span-4 min-w-0">{aside}</div>}
        </div>

        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}
