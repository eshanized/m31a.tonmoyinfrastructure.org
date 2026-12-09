'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Search,
  X,
} from 'lucide-react';

function formatDate(value) {
  return new Date(value + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function ArticleArtwork({ post, featured = false }) {
  const artworkClass = featured
    ? 'blog-artwork blog-artwork-featured'
    : 'blog-artwork blog-artwork-thumb';

  if (post.cover) {
    return (
      <div className={artworkClass + ' has-image'}>
        <Image
          src={post.cover}
          alt={post.coverAlt || post.title}
          fill
          sizes={featured ? '(max-width: 900px) 100vw, 42vw' : '(max-width: 640px) 112px, 184px'}
          priority={featured}
          className="blog-artwork-image"
        />
      </div>
    );
  }

  return (
    <div
      className={artworkClass + ' is-generated'}
      role="img"
      aria-label={'M31A editorial artwork for ' + post.title}
    >
      <span className="blog-artwork-orbit" aria-hidden="true" />
      <span className="blog-artwork-crosshair" aria-hidden="true" />
      <div className="blog-artwork-wordmark">
        <strong>M31A</strong>
        <span>{post.category || 'ENGINEERING'}</span>
      </div>
      <span className="blog-artwork-index" aria-hidden="true">
        JOURNAL <span>/</span> {String(post.date || '').slice(0, 4)}
      </span>
    </div>
  );
}

function FeaturedArticle({ post }) {
  return (
    <article className="blog-featured">
      <div className="blog-featured-copy">
        <div className="blog-featured-kicker">
          <span className="blog-featured-marker" aria-hidden="true" />
          Featured dispatch
        </div>

        <div className="blog-featured-meta">
          <span className="blog-category">{post.category}</span>
          <span className="blog-meta tabular-nums">
            <CalendarDays aria-hidden="true" />
            {formatDate(post.date)}
          </span>
        </div>

        <h2 className="blog-featured-title">
          <Link href={'/blog/' + post.slug}>{post.title}</Link>
        </h2>

        <p className="blog-featured-description">{post.description}</p>

        <div className="blog-featured-footer">
          <div className="blog-featured-byline">
            <span>{post.author}</span>
            <span aria-hidden="true">·</span>
            <span className="blog-meta">
              <Clock3 aria-hidden="true" />
              {post.readingTime} min read
            </span>
          </div>
          <Link href={'/blog/' + post.slug} className="blog-featured-link">
            Read the story <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <Link
        href={'/blog/' + post.slug}
        className="blog-featured-artwork-link"
        aria-label={'Read ' + post.title}
        tabIndex={-1}
      >
        <ArticleArtwork post={post} featured />
      </Link>
    </article>
  );
}

function ArticleListItem({ post, index }) {
  return (
    <article className="blog-list-item">
      <Link
        href={'/blog/' + post.slug}
        className="blog-list-artwork-link"
        aria-label={'Read ' + post.title}
        tabIndex={-1}
      >
        <ArticleArtwork post={post} />
      </Link>

      <div className="blog-list-copy">
        <div className="blog-list-meta">
          <span className="blog-category">{post.category}</span>
          <span className="blog-meta tabular-nums">
            <CalendarDays aria-hidden="true" />
            {formatDate(post.date)}
          </span>
          <span className="blog-list-number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="blog-list-title">
          <Link href={'/blog/' + post.slug}>{post.title}</Link>
        </h3>

        <p className="blog-list-description">{post.description}</p>

        <div className="blog-list-byline">
          <span>{post.author}</span>
          <span aria-hidden="true">·</span>
          <span className="blog-meta">
            <Clock3 aria-hidden="true" />
            {post.readingTime} min read
          </span>
        </div>
      </div>

      <Link
        href={'/blog/' + post.slug}
        className="blog-list-arrow"
        aria-label={'Read ' + post.title}
      >
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </article>
  );
}

export default function BlogIndex({ posts }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const normalizedQuery = query.trim().toLowerCase();

  const categories = useMemo(() => {
    const counts = new Map();
    posts.forEach((post) => counts.set(post.category, (counts.get(post.category) || 0) + 1));
    return [
      { name: 'All', count: posts.length },
      ...Array.from(counts, ([name, count]) => ({ name, count })),
    ];
  }, [posts]);

  const visiblePosts = posts.filter((post) => {
    const matchesCategory = category === 'All' || post.category === category;
    const searchable = [
      post.title,
      post.description,
      post.category,
      post.author,
      ...(post.tags || []),
    ].join(' ').toLowerCase();

    return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
  });

  const showFeatured = category === 'All' && normalizedQuery.length === 0 && visiblePosts.length > 0;
  const featured = showFeatured
    ? visiblePosts.find((post) => post.featured) || visiblePosts[0]
    : null;
  const archivePosts = featured
    ? visiblePosts.filter((post) => post.slug !== featured.slug)
    : visiblePosts;
  const hasFilters = normalizedQuery.length > 0 || category !== 'All';

  function clearFilters() {
    setQuery('');
    setCategory('All');
  }

  return (
    <div className="blog-index">
      {featured && <FeaturedArticle post={featured} />}

      <section className="blog-archive" aria-labelledby="blog-archive-heading">
        <div className="blog-archive-heading">
          <div>
            <p className="blog-section-eyebrow">The archive</p>
            <h2 id="blog-archive-heading">
              {hasFilters ? 'Matching articles' : 'More from the workbench'}
            </h2>
            <p className="blog-archive-subtitle">
              {hasFilters
                ? 'Articles matching your search and selected category.'
                : 'Notes, experiments, and releases from the M31A project.'}
            </p>
          </div>

          <label className="blog-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Search journal articles</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the journal"
            />
            {query && (
              <button
                type="button"
                className="blog-search-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X aria-hidden="true" />
              </button>
            )}
          </label>
        </div>

        <div className="blog-archive-toolbar">
          <div className="blog-filter-list" aria-label="Filter articles by category">
            {categories.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setCategory(item.name)}
                aria-pressed={category === item.name}
                className={category === item.name ? 'blog-filter is-active' : 'blog-filter'}
              >
                <span>{item.name}</span>
                <span className="blog-filter-count">{item.count}</span>
              </button>
            ))}
          </div>
          <span className="blog-result-count" aria-live="polite">
            {archivePosts.length} {archivePosts.length === 1 ? 'article' : 'articles'}
          </span>
        </div>

        {archivePosts.length > 0 ? (
          <div className="blog-article-list">
            {archivePosts.map((post, index) => (
              <ArticleListItem key={post.slug} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="blog-empty blog-empty-editorial">
            <BookOpen aria-hidden="true" />
            <p className="font-medium text-foreground">No articles found.</p>
            <p className="text-sm text-foreground-muted">
              Try a different search term or browse another category.
            </p>
            <button type="button" onClick={clearFilters} className="blog-read-link">
              Clear filters <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
