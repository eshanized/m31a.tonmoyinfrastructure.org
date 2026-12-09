import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
} from 'lucide-react';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/lib/site-config';

function formatDate(value) {
  return new Date(value + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function ArticleCover({ post }) {
  return (
    <figure className="blog-article-cover">
      {post.cover ? (
        <div className="blog-article-cover-frame">
          <Image
            src={post.cover}
            alt={post.coverAlt || post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1160px"
            className="blog-article-cover-image"
          />
        </div>
      ) : (
        <div
          className="blog-article-cover-frame blog-article-cover-fallback"
          role="img"
          aria-label={'M31A engineering journal artwork for ' + post.title}
        >
          <span className="blog-article-cover-orbit" aria-hidden="true" />
          <span className="blog-article-cover-orbit blog-article-cover-orbit-secondary" aria-hidden="true" />
          <span className="blog-article-cover-crosshair" aria-hidden="true" />
          <div className="blog-article-cover-wordmark">
            <strong>M31A</strong>
            <span>{post.category} / ENGINEERING JOURNAL</span>
          </div>
          <span className="blog-article-cover-index">FIELD NOTES · {String(post.date).slice(0, 4)}</span>
        </div>
      )}
      {post.coverAlt && <figcaption>{post.coverAlt}</figcaption>}
    </figure>
  );
}

function ArticleTableOfContents({ headings, post }) {
  return (
    <aside className="blog-reading-sidebar" aria-label="Article navigation">
      <div className="blog-reading-sidebar-inner">
        {headings.length > 0 && (
          <nav className="blog-toc blog-toc-editorial" aria-label="On this page">
            <p className="blog-reading-sidebar-label">In this article</p>
            <ol>
              {headings.map((heading, index) => (
                <li key={heading.id}>
                  <a href={'#' + heading.id} className={heading.level === 3 ? 'is-nested' : ''}>
                    <span className="blog-toc-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>{heading.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="blog-reading-note">
          <BookOpen aria-hidden="true" />
          <p>Part of the M31A Engineering Journal</p>
          <Link href="/blog">Explore all articles <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </aside>
  );
}

export default function BlogArticle({ post, html, headings }) {
  const tableOfContents = headings.filter((heading) => heading.level === 2 || heading.level === 3);
  const hasUpdatedDate = post.updated && post.updated !== post.date;

  return (
    <div className="blog-article-page w-full bg-background">
      <header className="blog-article-masthead">
        <Container size="default">
          <div className="blog-article-masthead-inner">
            <nav className="blog-article-breadcrumb" aria-label="Breadcrumb">
              <Link href="/blog"><ArrowLeft aria-hidden="true" /> Engineering Journal</Link>
              <span aria-hidden="true">/</span>
              <span>{post.category}</span>
            </nav>

            <div className="blog-article-heading">
              <div className="blog-article-kicker">
                <span className="blog-article-kicker-dot" aria-hidden="true" />
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>Engineering Journal</span>
              </div>

              <h1 className="blog-article-title">{post.title}</h1>
              <p className="blog-article-description">{post.description}</p>

              <div className="blog-article-byline">
                <span className="blog-article-avatar">
                  <Image
                    src={siteConfig.author.avatar}
                    alt=""
                    width={42}
                    height={42}
                    unoptimized
                  />
                </span>
                <span className="blog-article-author">
                  <span className="blog-article-author-name">
                    <a href={siteConfig.author.url} target="_blank" rel="noopener noreferrer">
                      {post.author}
                    </a>
                  </span>
                  <span className="blog-article-author-caption">M31A project author</span>
                </span>
                <span className="blog-article-byline-divider" aria-hidden="true" />
                <span className="blog-meta tabular-nums">
                  <CalendarDays aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                <span className="blog-meta tabular-nums">
                  <Clock3 aria-hidden="true" />
                  {post.readingTime} min read
                </span>
                {hasUpdatedDate && (
                  <span className="blog-article-updated">
                    Updated {formatDate(post.updated)}
                  </span>
                )}
              </div>

              {post.tags?.length > 0 && (
                <div className="blog-article-tags" aria-label="Article topics">
                  {post.tags.map((tag) => <span key={tag} className="blog-tag">{tag}</span>)}
                </div>
              )}
            </div>

            <ArticleCover post={post} />
          </div>
        </Container>
      </header>

      <main className="blog-reading-section">
        <Container size="default">
          <div className={tableOfContents.length ? 'blog-reading-layout' : 'blog-reading-layout no-toc'}>
            {tableOfContents.length > 0 && (
              <ArticleTableOfContents headings={tableOfContents} post={post} />
            )}

            <div className="blog-reading-main">
              <div className="blog-reading-main-topline">
                <span>THE ARTICLE</span>
                <span>{post.readingTime} MIN READ</span>
              </div>
              <article
                className="blog-prose blog-prose-editorial"
                dangerouslySetInnerHTML={{ __html: html }}
              />

              <div className="blog-article-endmark" aria-label="End of article">
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </div>

              <footer className="blog-article-author-card">
                <span className="blog-article-avatar blog-article-avatar-large">
                  <Image
                    src={siteConfig.author.avatar}
                    alt=""
                    width={52}
                    height={52}
                    unoptimized
                  />
                </span>
                <div className="blog-article-author-card-copy">
                  <span className="blog-reading-sidebar-label">Written by</span>
                  <strong>{post.author}</strong>
                  <p>Building M31A in the open: engineering notes, implementation details, and lessons from the workbench.</p>
                </div>
                <a href={siteConfig.author.url} target="_blank" rel="noopener noreferrer" aria-label="Visit author profile">
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </footer>

              <footer className="blog-article-footer blog-article-footer-editorial">
                <div>
                  <p className="blog-section-eyebrow">Keep exploring</p>
                  <h2>More from the workbench.</h2>
                  <p>Continue with the latest engineering notes, release deep-dives, and technical investigations.</p>
                </div>
                <div className="blog-article-footer-actions">
                  <Link href="/blog" className="blog-article-back-button">
                    <ArrowLeft aria-hidden="true" /> All journal entries
                  </Link>
                  <a className="blog-footer-link" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                    Explore the source <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </footer>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
