import { Compass, Home, BookOpen } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested M31A page could not be found.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center py-16 bg-background">
      <Container size="narrow" className="text-center flex flex-col items-center">
        <Compass className="w-6 h-6 text-foreground-subtle mb-4" strokeWidth={1.5} aria-hidden="true" />

        <span className="text-xs font-mono text-accent bg-accent-subtle px-2.5 py-1 rounded-[6px] border border-accent/30 mb-3">
          Error 404
        </span>

        <h1 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-foreground">
          Page not found
        </h1>

        <p className="mt-3 text-sm text-foreground-muted max-w-md leading-relaxed">
          The requested route does not exist on this site. Check the URL or return to the homepage.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary" size="md" icon={Home}>
            Return home
          </Button>
          <Button href="/features" variant="outline" size="md" icon={BookOpen}>
            Explore features
          </Button>
        </div>
      </Container>
    </div>
  );
}
