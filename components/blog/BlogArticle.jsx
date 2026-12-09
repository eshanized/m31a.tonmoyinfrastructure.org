import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3 } from 'lucide-react';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/lib/site-config';

function formatDate(value) {
  return new Date(value + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export default function BlogArticle({ post, html, headings }) {
  const tableOfContents = headings.filter((heading) => heading.level === 2 || heading.level === 3);

  return (
    <div className="w-full bg-background">
      <header className="blog-article-masthead w-full bg-background-soft border-b border-border py-10 md:py-14">
        <Container size="default">
          <div className="max-w-5xl mx-auto">
            <Link href="/blog" className="blog-back-link mb-6">
              <ArrowLeft aria-hidden="true" /> Back to the journal
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="blog-category">{post.category}</span>
              <span className="blog-meta tabular-nums">
                <CalendarDays aria-hidden="true" />
                {formatDate(post.date)}
              </span>
              <span className="blog-meta tabular-nums">
                <Clock3 aria-hidden="true" />
                {post.readingTime} min read
              </span>
            </div>

            <h1 className="blog-article-title">{post.title}</h1>
            <p className="blog-article-description">{post.description}</p>

            <div className="blog-author-line">
              <span>
                By{' '}
                <a href={siteConfig.author.url} target="_blank" rel="noopener noreferrer">
                  {post.author}
                </a>
              </span>
              <span className="blog-author-separator">·</span>
              <span>M31A Engineering Journal</span>
            </div>

            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {post.tags.map((tag) => <span key={tag} className="blog-tag">{tag}</span>)}
              </div>
            )}

            {post.cover && (
              <figure className="blog-article-cover">
                <div className="blog-article-cover-frame">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt || post.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 960px"
                    className="blog-article-cover-image"
                  />
                </div>
              </figure>
            )}
          </div>
        </Container>
      </header>

      <div className="py-10 md:py-14">
        <Container size="default">
          <div className="max-w-5xl mx-auto">
            <div className={tableOfContents.length ? 'blog-article-layout' : 'blog-article-layout no-toc'}>
              {tableOfContents.length > 0 && (
                <aside className="blog-toc" aria-label="On this page">
                  <p className="blog-toc-title">On this page</p>
                  <nav>
                    {tableOfContents.map((heading) => (
                      <a key={heading.id} href={'#' + heading.id} className={heading.level === 3 ? 'is-nested' : ''}>
                        {heading.title}
                      </a>
                    ))}
                  </nav>
                </aside>
              )}
              <article className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
            </div>

            <footer className="blog-article-footer">
              <div>
                <p className="text-xs font-mono text-accent">Continue exploring</p>
                <p className="text-sm text-foreground-muted mt-1.5">Explore the source code, read the documentation, or follow the release history.</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a className="blog-footer-link" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="blog-footer-link" href={siteConfig.links.docs} target="_blank" rel="noopener noreferrer">
                  Documentation <ArrowUpRight aria-hidden="true" />
                </a>
                <Link className="blog-footer-link" href="/changelog">
                  Changelog <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </footer>
          </div>
        </Container>
      </div>
    </div>
  );
}
