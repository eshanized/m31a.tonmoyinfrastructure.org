import { notFound } from 'next/navigation';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPostBySlug, getPosts, renderMarkdown } from '@/lib/blog';
import {
  DEFAULT_ALTERNATE_TYPES,
  DEFAULT_OG_IMAGE,
  DEFAULT_ROBOTS,
  TWITTER_CREATOR,
  getBreadcrumbStructuredData,
  getOrganizationRef,
} from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

const DANGLING_WORDS = /\s+(?:and|or|to|of|for|in|with|by|at|on|a|an|the|from|as|vs\.?|&|—|-|:|,)\s*$/i;

function clampSeoTitle(title) {
  if (!title) return 'Engineering Article';
  const maxLen = 58; // Allows " | M31A" (7 chars) while keeping rendered titles ~<=65 chars
  if (title.length <= maxLen) return title;
  const withoutPrefix = title.replace(/^M31A[^:]*:\s+/i, '').trim();
  if (withoutPrefix.length <= maxLen) return withoutPrefix;
  let shortened = withoutPrefix.slice(0, maxLen).replace(/\s+\S*$/, '').trim();
  while (shortened && DANGLING_WORDS.test(shortened)) {
    shortened = shortened.replace(DANGLING_WORDS, '').trim();
  }
  return shortened || withoutPrefix.slice(0, maxLen);
}

function clampDescription(desc, fallback) {
  const raw = desc || fallback || '';
  const limit = 158;
  if (raw.length <= limit) return raw;
  const trimAt = limit - 3;
  return `${raw.slice(0, trimAt).replace(/\s+\S*$/, '')}...`;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const seoTitle = post.seoTitle || clampSeoTitle(post.title);
  const seoDesc = clampDescription(post.description, post.title);
  const pageTitle = `${seoTitle} | ${siteConfig.name}`;
  const canonical = '/blog/' + post.slug;
  const imagePath = post.cover || DEFAULT_OG_IMAGE;
  const ogImage = new URL(imagePath, siteConfig.url).toString();
  const imageAlt = post.coverAlt || post.title;

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: post.tags,
    alternates: {
      canonical,
      types: DEFAULT_ALTERNATE_TYPES,
    },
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
      creator: TWITTER_CREATOR,
      images: [{ url: ogImage, alt: imageAlt }],
    },
    robots: DEFAULT_ROBOTS,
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
    inLanguage: 'en-US',
    datePublished: post.date,
    dateModified: post.updated,
    author: { '@type': 'Person', name: post.author, url: siteConfig.author.url },
    publisher: getOrganizationRef(),
    isPartOf: { '@id': `${siteConfig.url}#website` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': siteConfig.url + '/blog/' + post.slug },
    keywords: post.tags.join(', '),
    image: [new URL(post.cover || DEFAULT_OG_IMAGE, siteConfig.url).toString()],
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
