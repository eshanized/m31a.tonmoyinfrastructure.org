import { siteConfig } from '@/lib/site-config';
import { getPosts } from '@/lib/blog';
import { getExtensions } from '@/lib/extensions';
import { getHelpArticles } from '@/lib/help';
import { getRealLastModified } from '@/lib/sitemap-dates';

export const dynamic = 'force-static';

const CORE_ROUTE_FILES = [
  ['', ['app/page.jsx', 'components/hero/HeroSection.jsx']],
  ['/features', ['app/features/page.jsx', 'components/pages/FeaturesExplorer.jsx']],
  ['/extensions', ['app/extensions/page.jsx', 'public/extensions/registry.json']],
  ['/getting-started', ['app/getting-started/page.jsx', 'components/pages/GettingStartedClient.jsx']],
  ['/use-cases', ['app/use-cases/page.jsx', 'components/sections/UseCases.jsx']],
  ['/security', ['app/security/page.jsx', 'components/demonstrations/SecurityArchitecture.jsx']],
  ['/integrations', ['app/integrations/page.jsx', 'components/sections/IntegrationsSection.jsx']],
  ['/architecture', ['app/architecture/page.jsx', 'components/sections/ArchitectureSection.jsx']],
  ['/about', ['app/about/page.jsx']],
  ['/blog', ['app/blog/page.jsx']],
  ['/help', ['app/help/page.jsx', 'lib/help.js']],
  ['/tutorials/telegram-remote-assistant', ['app/tutorials/telegram-remote-assistant/page.jsx']],
  ['/announcements', ['app/announcements/page.jsx', 'announcements.json']],
  ['/changelog', ['app/changelog/page.jsx', 'lib/github.js']],
  ['/community', ['app/community/page.jsx']],
];

export default function sitemap() {
  const baseUrl = siteConfig.url;

  const coreRoutes = CORE_ROUTE_FILES.map(([route, files]) => ({
    url: baseUrl + route,
    lastModified: getRealLastModified(files),
  }));

  const helpRoutes = getHelpArticles().map((article) => ({
    url: baseUrl + '/help/' + article.slug,
    lastModified: new Date(article.updated + 'T00:00:00Z'),
  }));

  const articleRoutes = getPosts().map((post) => ({
    url: baseUrl + '/blog/' + post.slug,
    lastModified: new Date(post.updated + 'T00:00:00Z'),
  }));

  const extensionRoutes = getExtensions().map((ext) => ({
    url: baseUrl + '/extensions/' + ext.slug,
    lastModified: ext.lastUpdated
      ? new Date(ext.lastUpdated)
      : getRealLastModified(['public/extensions/registry.json']),
  }));

  return [...coreRoutes, ...helpRoutes, ...articleRoutes, ...extensionRoutes];
}
