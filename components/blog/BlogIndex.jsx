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

function ArticleCard({ post, featured = false }) {
  return (
    <article className={featured ? 'blog-featured-card' : 'blog-card'}>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="blog-category">{post.category}</span>
        <span className="blog-meta"><CalendarDays aria-hidden="true" />{formatDate(post.date)}</span>
      </div>
      <h2 className={featured ? 'blog-featured-title' : 'blog-card-title'}>
        <Link href={'/blog/' + post.slug}>{post.title}</Link>
      </h2>
      <p className="blog-card-description">{post.description}</p>
      <div className="flex flex-wrap items-center gap-4 mt-5">
        <span className="blog-meta"><Clock3 aria-hidden="true" />{post.readingTime} min read</span>
        <span className="blog-meta">{post.author}</span>
      </div>
      {post.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-5">
          {post.tags.slice(0, featured ? 5 : 3).map((tag) => (
            <span key={tag} className="blog-tag">{tag}</span>
          ))}
        </div>
      )}
      <Link href={'/blog/' + post.slug} className="blog-read-link mt-6">
        Read article <ArrowRight aria-hidden="true" />
      </Link>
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
      {featured && <ArticleCard post={featured} featured />}
      <section aria-labelledby="all-articles-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
          <div>
            <p className="blog-eyebrow">The archive</p>
            <h2 id="all-articles-heading" className="text-2xl font-semibold tracking-tight text-foreground">Latest articles</h2>
          </div>
          <label className="blog-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, topics, tags…"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2 mb-7" aria-label="Filter articles by category">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((post) => <ArticleCard key={post.slug} post={post} />)}
          </div>
        ) : (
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
        )}
      </section>
    </div>
  );
}
