import '@/styles/global.css';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import {
  DEFAULT_ALTERNATE_TYPES,
  DEFAULT_OG_IMAGE,
  DEFAULT_ROBOTS,
  DEFAULT_TWITTER_IMAGE,
  TWITTER_CREATOR,
  getStructuredData,
} from '@/lib/seo';
import { getLatestRelease, getRepoMetrics } from '@/lib/github';
import { getNpmDownloadStats, getNpmLatestVersion } from '@/lib/npm';
import { LiveMetricsProvider } from '@/components/providers/LiveMetricsProvider';
import ScrollProgress from '@/components/fx/ScrollProgress';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/footer/Footer';

// Clean geometric sans paired with JetBrains Mono for CLI commands and paths.
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Open-Source Terminal AI Coding Agent & CLI`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.seoDescription,
  applicationName: siteConfig.fullName,
  category: 'Developer Tools',
  keywords: [
    'M31A',
    'terminal AI coding agent',
    'open source AI coding CLI',
    'AI coding assistant terminal',
    'NVIDIA NIM',
    'Groq',
    'OpenRouter',
    'TokenRouter',
    'OrcaRouter',
    'RapidRouter',
    'Cloudflare Workers AI',
    'Native LSP',
    'M31A Impact',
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
    types: DEFAULT_ALTERNATE_TYPES,
  },
  openGraph: {
    title: `${siteConfig.name} — Terminal AI Coding Agent`,
    description: siteConfig.seoDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `${siteConfig.name} — Terminal AI Coding Agent` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Terminal AI Coding Agent`,
    description: siteConfig.seoDescription,
    creator: TWITTER_CREATOR,
    images: [DEFAULT_TWITTER_IMAGE],
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  robots: DEFAULT_ROBOTS,
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const [repoMetrics, latestRelease, npmDownloadStats, npmVersion] = await Promise.all([
    getRepoMetrics(),
    getLatestRelease(),
    getNpmDownloadStats(),
    getNpmLatestVersion(),
  ]);

  const version = latestRelease?.tag_name?.replace(/^v/, '') || siteConfig.version;
  const structuredData = JSON.stringify(getStructuredData(version)).replace(/</g, '\\u003c');

  const compactRelease = latestRelease
    ? {
        tag_name: latestRelease.tag_name,
        name: latestRelease.name,
        published_at: latestRelease.published_at,
        html_url: latestRelease.html_url,
        assets: Array.isArray(latestRelease.assets)
          ? latestRelease.assets.map(({ name, browser_download_url, size }) => ({
              name,
              browser_download_url,
              size,
            }))
          : [],
      }
    : null;

  const initialData = {
    repoMetrics: repoMetrics
      ? {
          stargazers_count: repoMetrics.stargazers_count,
          forks_count: repoMetrics.forks_count,
          open_issues_count: repoMetrics.open_issues_count,
        }
      : null,
    latestRelease: compactRelease,
    version,
    npmDownloadStats,
    npmDownloads: npmDownloadStats.monthly,
    npmVersion: npmVersion || version,
  };

  return (
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <script src="/theme-script.js" />
        <link rel="preconnect" href="https://avatars.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.npmjs.org" crossOrigin="anonymous" />\n        <link rel="preconnect" href="https://registry.npmjs.org" crossOrigin="anonymous" />
      </head>
      <body className="site-redesign min-h-screen flex flex-col bg-background text-foreground antialiased font-sans selection:bg-accent-subtle selection:text-accent">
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
