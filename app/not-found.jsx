import { ArrowRight, Compass } from 'lucide-react';
import QuickInstallPill from '@/components/hero/QuickInstallPill';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested M31A page could not be found.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="not-found-flightdeck relative flex w-full flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-[#46514b]" aria-hidden="true" />
      <p className="error-kicker inline-flex items-center gap-2">
        <Compass className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        Navigation fault / error 404
      </p>
      <h1 aria-label="Page not found" className="mt-8 select-none">404</h1>
      <p className="mt-8 max-w-lg text-pretty text-[15px] leading-relaxed">
        This route does not resolve to a page in the M31A system. Return to the overview,
        or jump straight into the terminal and get back to work.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href="/" className="btn btn-accent btn-md inline-flex items-center gap-2">
          Back to overview <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="/features" className="btn btn-outline btn-md inline-flex items-center gap-2">
          Inspect capabilities
        </a>
      </div>
      <div className="mt-7"><QuickInstallPill command={siteConfig.installCommand} tone="night" /></div>
      <p className="error-kicker mt-14">M31A / field sheet 404 / route not found</p>
    </div>
  );
}
