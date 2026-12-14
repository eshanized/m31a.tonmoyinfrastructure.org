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
    <header className="relative w-full overflow-hidden border-b border-border bg-background-soft">
      {/* Instrument backdrop: orbital rings, chart grid and registration ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] grid-paper [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 text-foreground/10"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="300" cy="300" r="150" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="300" r="230" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
        <circle cx="300" cy="300" r="288" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="300" x2="600" y2="300" stroke="currentColor" strokeWidth="1" />
        <line x1="300" y1="0" x2="300" y2="600" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="300" r="3" className="fill-accent" />
        <circle cx="150" cy="300" r="2" className="fill-accent" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-14 lg:px-12">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
          <span className="coordinate inline-flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
            m31a / dossier
          </span>
          <span className="coordinate hidden sm:inline">open source · mit · no telemetry</span>
        </div>

        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className={aside ? 'min-w-0 lg:col-span-8' : 'min-w-0 max-w-4xl lg:col-span-10'}>
            {badges && <div className="mb-5 flex flex-wrap items-center gap-2">{badges}</div>}

            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}

            <h1 className="text-balance font-display font-medium text-foreground">
              {title}
            </h1>

            {description && (
              <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-foreground-muted sm:text-base">
                {description}
              </p>
            )}

            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {aside && <div className="min-w-0 lg:col-span-4">{aside}</div>}
        </div>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
