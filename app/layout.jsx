import '@/styles/globals.css';
import { Fira_Code, Geist } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import { getStructuredData } from '@/lib/seo';
import { getChangelog, getLatestRelease, getRepoMetrics } from '@/lib/github';
import { getNpmDownloads, getNpmLatestVersion } from '@/lib/npm';
import { LiveMetricsProvider } from '@/components/providers/LiveMetricsProvider';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/footer/Footer';

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Open-Source AI Coding Agent for the Terminal`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.fullName,
  category: 'Developer Tools',
  keywords: [
    'M31A',
    'M31A origin story',
    'meaning behind the name M31A',
    'M31A name origin',
    'agentic coding terminal',
    'NVIDIA NIM',
    'AI coding agent',
    'Ink terminal UI',
    'TypeScript CLI',
    'Fira Code',
    'MCP servers',
    'sandboxing',
    'headless CI',
    'Eshan Roy',
  ],
  authors: [
    {
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
  ],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.organization,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteConfig.url,
    types: {
      'application/rss+xml': `${siteConfig.url}/feed.xml`,
    },
  },
  openGraph: {
    title: `${siteConfig.name} — Agentic Coding Terminal Powered by NVIDIA NIM`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Agentic Coding Terminal Powered by NVIDIA NIM`,
    description: siteConfig.description,
    creator: '@eshanized',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/brand/m31a-logo.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/brand/m31a-logo.svg' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#090a0f' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const [repoMetrics, latestRelease, releases, npmDownloads, npmVersion] = await Promise.all([
    getRepoMetrics(),
    getLatestRelease(),
    getChangelog(),
    getNpmDownloads(),
    getNpmLatestVersion(),
  ]);

  const version = latestRelease?.tag_name?.replace(/^v/, '') || siteConfig.version;
  const structuredData = JSON.stringify(getStructuredData(version)).replace(/</g, '\\u003c');

  const initialData = {
    repoMetrics,
    latestRelease,
    version,
    releases,
    npmDownloads,
    npmVersion: npmVersion || version,
  };

  return (
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${firaCode.variable} ${geist.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <script src="/theme-script.js" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://avatars.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://img.shields.io" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.npmjs.org" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased font-sans selection:bg-accent/20 selection:text-accent">
        <LiveMetricsProvider initialData={initialData}>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </LiveMetricsProvider>
      </body>
    </html>
  );
}