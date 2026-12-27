import Container from '@/components/ui/Container';
import BlogIndex from '@/components/blog/BlogIndex';
import JsonLd from '@/components/seo/JsonLd';
import { getPosts } from '@/lib/blog';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'M31A Engineering Journal',
  description:
    'Read M31A engineering notes, release deep-dives, sandboxing guides, multi-provider setups, and field reports from building an open-source coding agent.',
  path: '/blog',
});

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Engineering Journal', href: '/blog' },
]);

function formatDate(value) {
  if (!value) return 'No publications yet';
  return new Date(value + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function BlogPage() {
  const posts = getPosts().map(({ content, draft, wordCount, ...post }) => post);
  const latestPost = posts[0];

  return (
    <div className="w-full bg-background">
      <JsonLd data={breadcrumbData} />
      <header className="blog-journal-hero">
        <div className="blog-journal-hero-inner">
          <div className="blog-journal-intro">
            <p className="blog-journal-eyebrow">
              <span aria-hidden="true" className="blog-journal-status" />
              M31A <span aria-hidden="true">/</span> ENGINEERING JOURNAL
            </p>
            <h1 className="blog-journal-title">
              <span>Engineering,</span>
              <span>in the open.</span>
            </h1>
            <p className="blog-journal-description">
              The thinking behind the code. Engineering decisions, technical investigations,
              release notes, and lessons from building M31A in public.
            </p>
          </div>

          <aside className="blog-journal-overview" aria-label="Journal details">
            <div className="blog-journal-count">
              <span className="blog-journal-overview-label">Published writing</span>
              <strong>{String(posts.length).padStart(2, '0')}</strong>
              <span className="blog-journal-overview-note">
                {posts.length === 1 ? 'article in the journal' : 'articles in the journal'}
              </span>
            </div>
            <div className="blog-journal-latest">
              <span className="blog-journal-overview-label">Latest dispatch</span>
              <time dateTime={latestPost?.date || undefined}>
                {formatDate(latestPost?.date)}
              </time>
            </div>
            <a href="/feed.xml" className="blog-journal-rss">
              Subscribe via RSS <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </header>

      <section className="blog-journal-content" aria-label="M31A engineering articles">
        <Container size="default">
          {posts.length > 0 ? (
            <BlogIndex posts={posts} />
          ) : (
            <div className="blog-empty">
              <p className="font-medium text-foreground">The journal is being prepared.</p>
              <p className="text-sm text-foreground-muted">Published articles will appear here.</p>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
