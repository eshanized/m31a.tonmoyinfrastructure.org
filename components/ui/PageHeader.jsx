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
    <header className="page-header relative w-full overflow-hidden border-b border-border bg-background">
      <div className="page-header-inner relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-10 sm:px-8 md:pb-16 md:pt-14 lg:px-10">
        <div className="page-header-topline">
          <span className="page-header-brand">
            <span className="page-header-mark" aria-hidden="true">M</span>
            M31A <span aria-hidden="true">/</span> ENGINEERING
          </span>
          <span className="page-header-context">OPEN SOURCE SOFTWARE <span>·</span> MIT LICENSED</span>
        </div>

        <div className="page-header-grid">
          <div className={aside ? 'min-w-0 lg:col-span-8' : 'min-w-0 max-w-4xl lg:col-span-10'}>
            {badges && <div className="mb-5 flex flex-wrap items-center gap-2">{badges}</div>}
            {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}

            <h1 className="page-header-title text-balance font-display">
              {title}
            </h1>

            {description && (
              <p className="page-header-description">
                {description}
              </p>
            )}

            {actions && <div className="page-header-actions flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {aside && <div className="min-w-0 lg:col-span-4">{aside}</div>}
        </div>

        {children && <div className="page-header-children">{children}</div>}
      </div>
    </header>
  );
}
