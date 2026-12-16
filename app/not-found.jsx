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
    <div className="not-found-tracefield relative flex w-full flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <p className="error-kicker inline-flex items-center gap-2">
        <Compass className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        Route not found / 404
      </p>
      <h1 aria-label="Page not found" className="mt-8 select-none">404</h1>
      <p className="mt-8 max-w-lg text-pretty text-[15px] leading-relaxed">
        This route is outside the current repository map. Return to the overview,
        or start a new session from the terminal.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href="/" className="btn btn-accent btn-md inline-flex items-center gap-2">
          Back to M31A <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="/features" className="btn btn-outline btn-md inline-flex items-center gap-2">
          Explore capabilities
        </a>
      </div>
      <div className="mt-7"><QuickInstallPill command={siteConfig.installCommand} tone="night" /></div>
      <p className="error-kicker mt-14">M31A / route table / no matching path</p>
    </div>
  );
}
