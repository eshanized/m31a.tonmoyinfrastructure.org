import HeroSection from '@/components/hero/HeroSection';
import HallOfFame from '@/components/sections/HallOfFame';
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
import FaqSection from '@/components/sections/FaqSection';
import FinalCTA from '@/components/sections/FinalCTA';
import { siteConfig } from '@/lib/site-config';
import { faqs } from '@/lib/faq';

const faqStructuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}).replace(/</g, '\\u003c');

export const metadata = {
  title: { absolute: 'M31A — Terminal AI Coding Agent' },
  description:
    'We distribute M31A, an open-source terminal AI coding agent with Impact dependency analysis, 7 model providers, sandboxing, and Telegram control.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'M31A — Terminal AI Coding Agent',
    description:
      'We distribute M31A, an open-source terminal AI coding agent with Impact dependency analysis, 7 model providers, sandboxing, and Telegram control.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'M31A — Terminal AI Coding Agent' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M31A — Terminal AI Coding Agent',
    description:
      'We distribute M31A, an open-source terminal AI coding agent with Impact dependency analysis, 7 model providers, sandboxing, and Telegram control.',
    images: ['/twitter-image'],
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Community contributors */}
      <HallOfFame />

      {/* 3. Product Walkthrough & Overview */}
      <Introduction />

      {/* 4. Product Surfaces */}
      <ProductSurfaces />

      {/* 5. Agent Loop */}
      <ExecutionWorkflow />

      {/* 6. Core Capabilities */}
      <FeatureShowcase />

      {/* 7. Security Architecture */}
      <SecuritySection />

      {/* 8. Practical Developer Workflows */}
      <UseCases />

      {/* 9. Extension Points */}
      <IntegrationsSection />

      {/* 10. Technology Foundation */}
      <ArchitectureSection />

      {/* 11. Latest Releases & Updates */}
      <LatestUpdates />

      {/* 12. Open Source Community */}
      <CommunitySection />

      {/* 13. Frequently Asked Questions */}
      <FaqSection />

      {/* 14. Final Call-to-Action */}
      <FinalCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqStructuredData }} />
    </div>
  );
}
