import { notFound } from 'next/navigation';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPostBySlug, getPosts, renderMarkdown } from '@/lib/blog';
import { getBreadcrumbStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

function clampSeoTitle(title) {
  if (!title) return 'Engineering Article';
  // Account for HTML entity expansion (`&` -> `&amp;`, `'` -> `&#x27;`) in raw HTML `<title>` tags
  const hasEntities = (str) => /[&<>'"]/.test(str);
  const maxFor = (str) => (hasEntities(str) ? 48 : 53);

  if (title.length <= maxFor(title)) return title;
  const withoutPrefix = title.replace(/^M31A[^:]*:\s+/i, '').trim();
  if (withoutPrefix.length <= maxFor(withoutPrefix)) return withoutPrefix;
  const limit = maxFor(withoutPrefix);
  const shortened = withoutPrefix.slice(0, limit).replace(/\s+\S*$/, '').trim();
  return shortened || withoutPrefix.slice(0, limit);
}

function clampDescription(desc, fallback) {
  const raw = desc || fallback || '';
  const limit = /[&<>'"]/.test(raw) ? 148 : 155;
  if (raw.length <= limit) return raw;
  const trimAt = limit - 3;
  return `${raw.slice(0, trimAt).replace(/\s+\S*$/, '')}...`;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const seoTitle = clampSeoTitle(post.title);
  const seoDesc = clampDescription(post.description, post.title);
  const pageTitle = `${seoTitle} | ${siteConfig.name}`;
  const canonical = '/blog/' + post.slug;
  const ogImage = new URL('/opengraph-image', siteConfig.url).toString();
  const imageAlt = post.coverAlt || post.title;

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: post.tags,
    alternates: { canonical },
    authors: [{ name: post.author, url: siteConfig.author.url }],
    openGraph: {
      type: 'article',
      title: pageTitle,
      description: seoDesc,
      url: siteConfig.url + canonical,
      siteName: siteConfig.name,
      locale: 'en_US',
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [siteConfig.author.url],
      tags: post.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: seoDesc,
      images: [{ url: ogImage, alt: imageAlt }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const rendered = renderMarkdown(post.content);
  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', href: '/' },
    { name: 'Engineering Journal', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}` },
  ]);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    author: { '@type': 'Person', name: post.author, url: siteConfig.author.url },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.author.organization,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/brand/m31a-logo.svg`,
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': siteConfig.url + '/blog/' + post.slug },
    keywords: post.tags.join(', '),
    image: [new URL(post.cover || '/opengraph-image', siteConfig.url).toString()],
    articleSection: post.category,
    wordCount: post.wordCount,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <BlogArticle post={post} html={rendered.html} headings={rendered.headings} />
    </>
  );
}
