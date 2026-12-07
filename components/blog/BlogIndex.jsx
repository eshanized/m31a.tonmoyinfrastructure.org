'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarDays, Clock3, Search } from 'lucide-react';

function formatDate(value) {
  return new Date(value + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function ArticleRow({ post, featured = false }) {
  return (
    <article
      className={
        featured
          ? 'border border-border rounded-[10px] overflow-hidden bg-surface grid grid-cols-1 lg:grid-cols-12'
          : 'p-6 sm:p-8 flex flex-col justify-between gap-5 bg-background'
      }
    >
      <div className={featured ? 'lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-4 min-w-0' : 'space-y-3 min-w-0'}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="blog-category">{post.category}</span>
          {featured && (
            <span className="text-xs font-mono text-foreground-subtle px-2 py-0.5 rounded-[4px] border border-border bg-surface-muted">
              Featured dispatch
            </span>
          )}
          <span className="blog-meta tabular-nums">
            <CalendarDays aria-hidden="true" />
            {formatDate(post.date)}
          </span>
        </div>

        <h2 className={featured ? 'blog-featured-title' : 'blog-card-title'}>
          <Link href={'/blog/' + post.slug}>{post.title}</Link>
        </h2>

        <p className="blog-card-description">{post.description}</p>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {post.tags.slice(0, featured ? 5 : 3).map((tag) => (
              <span key={tag} className="blog-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>

      <div
        className={
          featured
            ? 'lg:col-span-4 p-6 sm:p-8 lg:p-10 bg-background-soft border-t lg:border-t-0 lg:border-l border-border flex flex-col justify-between gap-4'
            : 'flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border'
        }
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-foreground-subtle font-mono">
          <span className="blog-meta tabular-nums">
            <Clock3 aria-hidden="true" />
            {post.readingTime} min read
          </span>
          <span aria-hidden="true">·</span>
          <span>{post.author}</span>
        </div>

        <Link href={'/blog/' + post.slug} className="blog-read-link">
          Read article <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function BlogIndex({ posts }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = useMemo(
    () => ['All', ...new Set(posts.map((post) => post.category))],
    [posts],
  );
  const normalizedQuery = query.trim().toLowerCase();

  const matches = (post) => {
    const matchesCategory = category === 'All' || post.category === category;
    const haystack = [
      post.title,
      post.description,
      post.category,
      post.author,
      ...post.tags,
    ].join(' ').toLowerCase();
    return matchesCategory && (!normalizedQuery || haystack.includes(normalizedQuery));
  };

  const visiblePosts = posts.filter(matches);
  const featured = visiblePosts.find((post) => post.featured) || visiblePosts[0];
  const filtered = visiblePosts.filter((post) => post.slug !== featured?.slug);

  return (
    <div className="space-y-12">
      {featured && <ArticleRow post={featured} featured />}

      <section aria-labelledby="all-articles-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
          <div>
            <p className="text-xs font-mono text-accent mb-2">The archive</p>
            <h2 id="all-articles-heading" className="text-2xl font-display font-medium text-foreground">
              Latest articles
            </h2>
          </div>

          <label className="blog-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, topics, tags"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-border" aria-label="Filter articles by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={category === item ? 'blog-filter is-active' : 'blog-filter'}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="border border-border rounded-[10px] overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
            {filtered.map((post, idx) => (
              <div key={post.slug} className={idx >= 2 ? 'border-t border-border' : ''}>
                <ArticleRow post={post} />
              </div>
            ))}
          </div>
        ) : visiblePosts.length === 0 ? (
          <div className="blog-empty">
            <BookOpen aria-hidden="true" />
            <p className="font-medium text-foreground">No articles match this search.</p>
            <p className="text-sm text-foreground-muted">Try another phrase or select a different category.</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setCategory('All'); }}
              className="blog-read-link"
            >
              Clear filters <ArrowRight aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
