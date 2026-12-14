import { ArrowRight, Compass } from 'lucide-react';
import Starfield from '@/components/fx/Starfield';
import QuickInstallPill from '@/components/hero/QuickInstallPill';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested M31A page could not be found.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative w-full overflow-hidden bg-[#061120] text-[#e8f0ff]">
      <Starfield className="absolute inset-0 h-full w-full opacity-70" density={0.9} theme="dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,107,97,0.10),transparent_62%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 text-[#2b4d78] opacity-60"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="300" cy="300" r="150" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="300" r="230" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
        <circle cx="300" cy="300" r="288" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="300" x2="600" y2="300" stroke="currentColor" strokeWidth="1" />
        <line x1="300" y1="0" x2="300" y2="600" stroke="currentColor" strokeWidth="1" />
        <circle cx="450" cy="300" r="3" fill="#e57474" />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-24 pt-24 text-center sm:px-8 md:pt-32 lg:px-12">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] text-[#e57474]">
          <Compass className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          signal lost · error 404
        </p>

        <h1
          aria-label="Page not found"
          className="mt-6 select-none font-display text-[26vw] font-medium leading-[0.8] tracking-[-0.06em] text-transparent sm:text-[16rem]"
          style={{ WebkitTextStroke: '1.5px rgb(255 107 97 / 0.55)' }}
        >
          404
        </h1>

        <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-[#9fb3cc]">
          This coordinate doesn&apos;t resolve to a page on this site. Recalibrate to the
          homepage, or jump straight into the terminal.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          <a
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#e57474] px-5 text-sm font-medium text-[#061120] transition-colors hover:bg-[#f49a9a]"
          >
            Return home
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a
            href="/features"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#2b4d78] bg-[#0a1a30] px-5 text-sm font-medium text-[#e8f0ff] transition-colors hover:border-[#e57474]"
          >
            Explore features
          </a>
        </div>

        <div className="mt-6 flex justify-center">
          <QuickInstallPill command={siteConfig.installCommand} tone="night" />
        </div>

        <p className="mt-14 font-mono text-[10px] text-[#7d94b3]">
          dwg m31a-404 · sheet not found · check the drawing index
        </p>
      </div>
    </div>
  );
}
