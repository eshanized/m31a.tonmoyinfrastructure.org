import Starfield from '@/components/fx/Starfield';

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
    <header className="page-header-shell relative w-full overflow-hidden border-b border-border bg-background-soft">
      <div className="page-header-orbit" aria-hidden="true">
        <span className="page-header-orbit__core" />
        <span className="page-header-orbit__caption">M31A / FIELD SYSTEM</span>
      </div>
      {/* Subtle architectural ruling over a calm starfield */}
      <div aria-hidden="true" className="page-header-glow pointer-events-none absolute inset-0 opacity-70" />
      <Starfield
        className="absolute inset-0 h-full w-full opacity-35 [mask-image:radial-gradient(90%_120%_at_82%_20%,#000_25%,transparent_72%)]"
        density={0.45}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent/60 via-everblush-cyan/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-14 lg:px-12">
        <div className="flex items-center justify-between gap-4">
          <span className="coordinate inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="eb-tri">
              <span className="eb-dot eb-dot--green" />
              <span className="eb-dot eb-dot--yellow" />
              <span className="eb-dot eb-dot--cyan" />
            </span>
            M31A / AUTONOMOUS ENGINEERING
          </span>
          <span className="coordinate hidden sm:inline">OPEN SOURCE · MIT · TYPESCRIPT</span>
        </div>

        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className={aside ? 'min-w-0 lg:col-span-8' : 'min-w-0 max-w-4xl lg:col-span-10'}>
            {badges && <div className="mb-5 flex flex-wrap items-center gap-2">{badges}</div>}

            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}

            <h1 className="text-balance font-display text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-foreground">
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
