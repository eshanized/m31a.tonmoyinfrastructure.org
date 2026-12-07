import Link from 'next/link';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Getting Started with M31A',
  description: 'Install M31A, configure a model provider, and run your first terminal coding-agent session. Requires Node.js 20 or later for npm installation.',
  path: '/getting-started',
  keywords: ['install M31A', 'M31A quickstart', 'terminal AI coding agent', 'M31A setup'],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Getting Started with M31A',
  description: 'Install M31A, configure a model provider, and start a coding-agent session from the terminal.',
  mainEntityOfPage: siteConfig.url + '/getting-started',
  about: { '@type': 'SoftwareApplication', name: siteConfig.fullName, url: siteConfig.url },
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  publisher: { '@type': 'Organization', name: siteConfig.author.organization, url: 'https://tonmoyinfrastructure.org' },
};

const steps = [
  { title: 'Check the runtime', description: 'The npm distribution requires Node.js 20 or later. Verify that Node.js and npm are available.', command: 'node --version\nnpm --version' },
  { title: 'Install M31A', description: 'Use npx for a one-time run, or install the command globally for regular terminal use.', command: 'npm install --global m31a\n# Or run without a global installation\nnpx m31a' },
  { title: 'Configure a model provider', description: 'NVIDIA NIM is the default provider. Create an API key through NVIDIA and expose it to the process environment before starting M31A.', command: 'export NVIDIA_API_KEY="nvapi-..."' },
  { title: 'Start in a project directory', description: 'Run M31A from the repository you want to work on. The agent can then use the workspace context and the configured approval and tool policies.', command: 'cd /path/to/your/project\nm31a' },
];

export default function GettingStartedPage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <JsonLd data={structuredData} />
      <Container size="default">
        <header className="max-w-3xl mb-12">
          <Badge variant="default" className="mb-3">Quickstart</Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground text-balance">Start using M31A in your terminal</h1>
          <p className="mt-5 text-base md:text-lg text-foreground-muted leading-relaxed">M31A is an open-source AI coding agent that runs from your shell. Install the CLI, configure a provider, and launch it inside a project directory.</p>
        </header>
        <section className="max-w-4xl space-y-8" aria-label="Installation steps">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-xl border border-border bg-surface p-5 md:p-7">
              <p className="text-xs font-mono text-foreground-subtle mb-2">STEP {index + 1}</p>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">{step.title}</h2>
              <p className="mt-2 text-sm md:text-base text-foreground-muted leading-relaxed">{step.description}</p>
              <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-background p-4 text-sm leading-relaxed"><code>{step.command}</code></pre>
            </article>
          ))}
        </section>
        <section className="max-w-4xl mt-12">
          <h2 className="text-2xl font-semibold text-foreground">Provider and tool configuration</h2>
          <p className="mt-3 text-sm md:text-base text-foreground-muted leading-relaxed">M31A also includes built-in Groq and OpenRouter provider configurations. The interactive <code>/auth</code> and <code>/model</code> commands help configure credentials and select models; the CLI can list providers and available models.</p>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed"><code>{'m31a models providers\nm31a models list --all'}</code></pre>
          <p className="mt-4 text-sm text-foreground-muted leading-relaxed">Source-backed web search is an optional Exa integration and requires <code>EXA_API_KEY</code>. Without that key, M31A can still use its web-fetch functionality; web search does not silently fall back to an anonymous provider.</p>
        </section>
        <nav className="mt-12 flex flex-wrap gap-4" aria-label="Further setup documentation">
          <Link className="text-sm font-medium text-foreground underline underline-offset-4" href="/tutorials/telegram-remote-assistant">Telegram Remote Assistant tutorial</Link>
          <a className="text-sm font-medium text-foreground underline underline-offset-4" href={siteConfig.links.docs + 'docs/getting-started/quickstart'} target="_blank" rel="noopener noreferrer">Full quickstart documentation</a>
          <a className="text-sm font-medium text-foreground underline underline-offset-4" href={siteConfig.links.docs + 'docs/getting-started/authentication'} target="_blank" rel="noopener noreferrer">Authentication guide</a>
          <Link className="text-sm font-medium text-foreground underline underline-offset-4" href="/security">Read the security model</Link>
          <a className="text-sm font-medium text-foreground underline underline-offset-4" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">Inspect the source on GitHub</a>
        </nav>
      </Container>
    </div>
  );
}
