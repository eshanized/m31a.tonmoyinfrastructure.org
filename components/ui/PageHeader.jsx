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
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="page-header-topline">
          <span className="page-header-brand">
            <span className="page-header-brand__mark">M</span>
            M31A / ENGINEERING CONTEXT
          </span>
          <span className="page-header-meta">REPOSITORY INTELLIGENCE · OPEN SOURCE · MIT</span>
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
                <span>Dependency trace / 01</span>
                <span>Sample system</span>
              </div>
              <svg className="page-header-art__graph" viewBox="0 0 520 205" fill="none">
                <path d="M46 102 C112 102 118 42 184 42 S262 102 326 102 S394 42 472 42" />
                <path d="M46 102 C112 102 118 162 184 162 S262 102 326 102 S394 162 472 162" />
                <path d="M184 42 C238 42 250 102 326 102" />
                <path d="M184 162 C238 162 250 102 326 102" />
                <path d="M326 102 L472 42 M326 102 L472 162" />
                <circle cx="46" cy="102" r="7" className="node node--source" />
                <circle cx="184" cy="42" r="5" />
                <circle cx="184" cy="162" r="5" />
                <circle cx="326" cy="102" r="8" className="node node--active" />
                <circle cx="472" cy="42" r="5" />
                <circle cx="472" cy="162" r="5" />
              </svg>
              <div className="page-header-art__rows">
                <div className="page-header-art__row"><span>01</span><strong>Index the repository</strong><span>AST / graph</span></div>
                <div className="page-header-art__row"><span>02</span><strong>Trace affected code</strong><span>Callers / LCOV</span></div>
                <div className="page-header-art__row"><span>03</span><strong>Control the change</strong><span>Policy / sandbox</span></div>
              </div>
              <div className="page-header-art__foot"><span>TRACE COMPLETE</span><span>● M31A</span></div>
            </div>
          )}
        </div>
        {children && <div className="pb-10">{children}</div>}
      </div>
    </header>
  );
}
