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
    <header className="page-header-shell relative w-full overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="page-header-topline">
          <span className="page-header-brand">
            <span className="page-header-brand__mark">M</span>
            M31A / ENGINEERING CONTROL SYSTEM
          </span>
          <span className="page-header-meta">FIELD SHEET 031-A · OPEN SOURCE · MIT</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:py-20">
          <div className="min-w-0">
            {badges && <div className="mb-5 flex flex-wrap items-center gap-2">{badges}</div>}
            {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
            <h1 className="page-header-title mt-5 text-balance">{title}</h1>
            {description && <p className="page-header-description mt-5 max-w-2xl text-pretty">{description}</p>}
            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {aside ? <div className="min-w-0">{aside}</div> : (
            <div className="page-header-art" aria-hidden="true">
              <div className="page-header-art__head">
                <span>System map / 031-A</span>
                <span>Execution sequence</span>
              </div>
              <div className="page-header-art__rows">
                <div className="page-header-art__row"><span>01</span><strong>Map the repository</strong><span>AST / graph</span></div>
                <div className="page-header-art__row"><span>02</span><strong>Assess the impact</strong><span>Risk / LCOV</span></div>
                <div className="page-header-art__row"><span>03</span><strong>Control execution</strong><span>Policy / sandbox</span></div>
                <div className="page-header-art__row"><span>04</span><strong>Verify the result</strong><span>Tests / history</span></div>
              </div>
              <div className="page-header-art__foot"><span>M31A / FLIGHT DECK</span><span>READY</span></div>
              <span className="page-header-art__stamp">M31A</span>
            </div>
          )}
        </div>
        {children && <div className="pb-10">{children}</div>}
      </div>
    </header>
  );
}
