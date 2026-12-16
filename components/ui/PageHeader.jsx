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
    <header className="page-header-shell relative w-full overflow-hidden">
      <Starfield className="page-header-stars pointer-events-none absolute inset-0 h-full w-full" density={0.2} />
      <div className="page-header-glow page-header-glow--one" aria-hidden="true" />
      <div className="page-header-glow page-header-glow--two" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="page-header-topline">
          <span className="page-header-brand"><span className="page-header-brand__mark">M</span>M31A / AUTONOMOUS ENGINEERING</span>
          <span className="page-header-meta">THE ENGINEERING SYSTEM · OPEN SOURCE · MIT</span>
        </div>
        <div className="grid grid-cols-1 items-center gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:py-20">
          <div className="min-w-0">
            {badges && <div className="mb-5 flex flex-wrap items-center gap-2">{badges}</div>}
            {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
            <h1 className="page-header-title mt-5 text-balance text-foreground">{title}</h1>
            {description && <p className="page-header-description mt-5 max-w-2xl text-pretty">{description}</p>}
            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside ? <div className="min-w-0">{aside}</div> : (
            <div className="page-header-art" aria-hidden="true">
              <div className="page-header-art__ring page-header-art__ring--outer" />
              <div className="page-header-art__ring page-header-art__ring--inner" />
              <div className="page-header-art__core">M31A</div>
              <span className="page-header-art__tag">AUTONOMOUS CORE / 02.6</span>
            </div>
          )}
        </div>
        {children && <div className="pb-10">{children}</div>}
      </div>
    </header>
  );
}
