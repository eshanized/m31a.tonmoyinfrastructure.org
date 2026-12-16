import '@/styles/globals.css';
import { JetBrains_Mono, Manrope, Space_Grotesk } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import { getStructuredData } from '@/lib/seo';
import { getChangelog, getLatestRelease, getRepoMetrics } from '@/lib/github';
import { getNpmDownloads, getNpmLatestVersion } from '@/lib/npm';
import { LiveMetricsProvider } from '@/components/providers/LiveMetricsProvider';
import ScrollProgress from '@/components/fx/ScrollProgress';
import DraftingBackdrop from '@/components/fx/DraftingBackdrop';
import CursorGlow from '@/components/fx/CursorGlow';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/footer/Footer';

// A calmer product interface pairs Manrope and Space Grotesk with JetBrains Mono
// for the command-line details and code surfaces.
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: 'variable',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: 'variable',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: 'variable',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Terminal AI Coding Agent`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.seoDescription,
  applicationName: siteConfig.fullName,
  category: 'Developer Tools',
  keywords: [
    'M31A',
    'terminal AI coding agent',
    'M31A Impact',
    'static dependency analysis',
    'NVIDIA NIM',
    'Groq',
    'OpenRouter',
    'TokenRouter',
    'OrcaRouter',
    'Cloudflare Workers AI',
    'Engineering Workspace',
    'Native LSP',
    'Telegram remote assistant',
    'Ink terminal UI',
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
    title: `${siteConfig.name} — Terminal AI Coding Agent`,
    description: siteConfig.seoDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${siteConfig.name} — Terminal AI Coding Agent` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Terminal AI Coding Agent`,
    description: siteConfig.seoDescription,
    creator: '@eshanized',
    images: ['/twitter-image'],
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
    { media: '(prefers-color-scheme: light)', color: '#f4f0e6' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1728' },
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
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${jetbrainsMono.variable} ${manrope.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <script src="/theme-script.js" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://avatars.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.npmjs.org" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased font-sans selection:bg-accent-subtle selection:text-accent">
        <DraftingBackdrop />
        <CursorGlow />
        <LiveMetricsProvider initialData={initialData}>
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </LiveMetricsProvider>
      </body>
    </html>
  );
}
