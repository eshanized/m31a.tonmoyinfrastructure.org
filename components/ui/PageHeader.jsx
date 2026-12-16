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
    <header className="page-header-shell relative w-full overflow-hidden" data-sheet="M31A-02">
      <Starfield
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25 [mask-image:linear-gradient(90deg,#000,transparent_88%)]"
        density={0.32}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="page-header-topline">
          <span className="coordinate inline-flex items-center gap-2.5">
            <span className="status-dot" aria-hidden="true" />
            M31A / AUTONOMOUS ENGINEERING
          </span>
          <span className="coordinate hidden sm:inline">FIELD SHEET · PRODUCT DOCUMENTATION · MIT</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:pt-12">
          <div className="min-w-0">
            {badges && <div className="mb-5 flex flex-wrap items-center gap-2">{badges}</div>}
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}

            <h1 className="page-header-title text-balance text-foreground">
              {title}
            </h1>

            {description && (
              <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-foreground-muted sm:text-base">
                {description}
              </p>
            )}

            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          <aside className="min-w-0">
            {aside || (
              <div className="page-header-stamp" aria-label="M31A documentation field sheet">
                <span className="page-header-stamp__label">SYSTEM / DOCUMENT INDEX</span>
                <span className="page-header-stamp__mark">M31A</span>
                <span className="page-header-stamp__rule">AUTONOMOUS ENGINEERING</span>
                <span className="page-header-stamp__meta">SHEET 01 · REV 02.6 · PUBLIC</span>
              </div>
            )}
          </aside>
        </div>

        {children && <div className="mt-8">{children}</div>}

        <div className="dimension mt-9 pb-4">
          <span>FIG. M31A</span>
          <span>BLUEPRINT SERIES / {eyebrow || 'DOCUMENTATION'}</span>
          <span>END OF HEADER</span>
        </div>
      </div>
    </header>
  );
}
