import HeroSection from '@/components/hero/HeroSection';
import Introduction from '@/components/sections/Introduction';
import ProductSurfaces from '@/components/sections/ProductSurfaces';
import ExecutionWorkflow from '@/components/sections/ExecutionWorkflow';
import FeatureShowcase from '@/components/sections/FeatureShowcase';
import SecuritySection from '@/components/sections/SecuritySection';
import UseCases from '@/components/sections/UseCases';
import IntegrationsSection from '@/components/sections/IntegrationsSection';
import ArchitectureSection from '@/components/sections/ArchitectureSection';
import LatestUpdates from '@/components/sections/LatestUpdates';
import CommunitySection from '@/components/sections/CommunitySection';
import FinalCTA from '@/components/sections/FinalCTA';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: { absolute: 'M31A — Open-Source AI Coding Agent for the Terminal' },
  description:
    'M31A is an open-source AI coding agent for the terminal. Explore codebases, understand change impact, edit files with approval controls, and run coding workflows from your shell.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'M31A — Open-Source AI Coding Agent for the Terminal',
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M31A — Open-Source AI Coding Agent for the Terminal',
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Product Introduction */}
      <Introduction />

      {/* 3. Product Surfaces */}
      <ProductSurfaces />

      {/* 4. Agent Loop: From intent to verified change */}
      <ExecutionWorkflow />

      {/* 5. Core Capabilities */}
      <FeatureShowcase />

      {/* 6. Security Architecture */}
      <SecuritySection />

      {/* 7. Practical Developer Workflows */}
      <UseCases />

      {/* 8. Extension Points */}
      <IntegrationsSection />

      {/* 9. Technology Foundation */}
      <ArchitectureSection />

      {/* 10. Latest Releases & Updates */}
      <LatestUpdates />

      {/* 11. Open Source Community */}
      <CommunitySection />

      {/* 12. Final Call-to-Action */}
      <FinalCTA />
    </div>
  );
}