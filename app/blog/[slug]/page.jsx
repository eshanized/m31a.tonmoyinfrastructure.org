import { notFound } from 'next/navigation';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPostBySlug, getPosts, renderMarkdown } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const pageTitle = post.title + ' | M31A Engineering Journal';
  const canonical = '/blog/' + post.slug;
  const image = post.cover || '/opengraph-image';

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical },
    authors: [{ name: post.author, url: siteConfig.author.url }],
    keywords: post.tags,
    openGraph: {
      type: 'article',
      title: pageTitle,
      description: post.description,
      url: siteConfig.url + canonical,
      siteName: siteConfig.name,
      locale: 'en_US',
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [siteConfig.author.url],
      tags: post.tags,
      images: [{ url: image, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: post.description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const rendered = renderMarkdown(post.content);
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
      url: 'https://tonmoyinfrastructure.org',
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': siteConfig.url + '/blog/' + post.slug },
    about: {
      '@type': 'SoftwareApplication',
      '@id': siteConfig.url + '#software',
      name: siteConfig.fullName,
      url: siteConfig.url,
    },
    isPartOf: { '@type': 'Blog', name: 'M31A Engineering Journal', url: siteConfig.url + '/blog' },
    keywords: post.tags.join(', '),
    articleSection: post.category,
    wordCount: post.wordCount,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <BlogArticle post={post} html={rendered.html} headings={rendered.headings} />
    </>
  );
}
