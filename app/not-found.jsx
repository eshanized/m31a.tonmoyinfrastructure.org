import { ArrowRight, Compass } from 'lucide-react';
import AmbientParticles from '@/components/fx/AmbientParticles';
import QuickInstallPill from '@/components/hero/QuickInstallPill';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested M31A page could not be found.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative w-full overflow-hidden bg-background text-foreground">
      <AmbientParticles className="pointer-events-none absolute inset-0 h-full w-full opacity-80" density={0.85} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-24 pt-24 text-center sm:px-8 md:pt-32 lg:px-12">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] text-[#e57474]">
          <Compass className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          signal lost · error 404
        </p>

        <h1
          aria-label="Page not found"
          className="mt-6 select-none font-display text-[26vw] font-medium leading-[0.8] tracking-[-0.06em] text-transparent sm:text-[16rem]"
          style={{ WebkitTextStroke: '1.5px rgb(229 116 116 / 0.55)' }}
        >
          404
        </h1>

        <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-[#aeb8b7]">
          This coordinate doesn&apos;t resolve to a page on this site. Recalibrate to the
          homepage, or jump straight into the terminal.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          <a
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#8ccf7e] px-6 text-sm font-medium text-[#0f1a11] transition-colors hover:bg-[#a4dd97]"
          >
            Return home
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a
            href="/features"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#415056] bg-[#1e2629] px-6 text-sm font-medium text-[#e1e6e5] transition-colors hover:border-[#8ccf7e]/60"
          >
            Explore features
          </a>
        </div>

        <div className="mt-6 flex justify-center">
          <QuickInstallPill command={siteConfig.installCommand} tone="night" />
        </div>

        <p className="mt-14 font-mono text-[10px] text-[#7f8d90]">
          dwg m31a-404 · sheet not found · check the navigation index
        </p>
      </div>
    </div>
  );
}
