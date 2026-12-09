import { describe, expect, it } from 'vitest';
import {
  getPosts,
  getPostBySlug,
  parseFrontmatter,
  renderMarkdown,
  slugifyHeading,
} from '@/lib/blog';

describe('Markdown blog content', () => {
  it('parses required metadata, arrays, booleans, and the Markdown body', () => {
    const parsed = parseFrontmatter([
      '---',
      'title: "A test article"',
      'description: "A safe summary."',
      'date: "2026-12-05"',
      'author: "Eshan Roy"',
      'tags:',
      '  - M31A',
      '  - Engineering',
      'featured: true',
      'draft: false',
      '---',
      '',
      'Body paragraph.',
    ].join('\n'));

    expect(parsed.metadata.title).toBe('A test article');
    expect(parsed.metadata.tags).toEqual(['M31A', 'Engineering']);
    expect(parsed.metadata.featured).toBe(true);
    expect(parsed.metadata.draft).toBe(false);
    expect(parsed.content).toBe('Body paragraph.');
  });

  it('rejects missing frontmatter and duplicate fields', () => {
    expect(() => parseFrontmatter('# Missing metadata')).toThrow(/frontmatter/);
    expect(() => parseFrontmatter([
      '---',
      'title: "First"',
      'title: "Second"',
      '---',
      'Body',
    ].join('\n'))).toThrow(/duplicate frontmatter field/);
  });

  it('renders headings with stable unique IDs and builds the table of contents', () => {
    const result = renderMarkdown('## Change impact\n\n## Change impact\n\n### Coverage');
    expect(result.headings).toEqual([
      { level: 2, title: 'Change impact', id: 'change-impact' },
      { level: 2, title: 'Change impact', id: 'change-impact-2' },
      { level: 3, title: 'Coverage', id: 'coverage' },
    ]);
    expect(result.html).toContain('id="change-impact-2"');
  });

  it('renders fenced code, GFM tables, lists, links, and emphasis', () => {
    const markdown = [
      'A **clear** explanation with `inline code`.',
      '',
      '- First item',
      '- Second item',
      '',
      '| Mode | Access |',
      '| --- | --- |',
      '| plan | read-only |',
      '',
      '~~~ts',
      'const safe = true;',
      '~~~',
      '',
      '[Source](https://github.com/eshanized/M31A)',
    ].join('\n').replaceAll('`', String.fromCharCode(96));
    const { html } = renderMarkdown(markdown);

    expect(html).toContain('<strong>clear</strong>');
    expect(html).toContain('<code>inline code</code>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<table>');
    expect(html).toContain('class="language-ts"');
    expect(html).toContain('const safe = true;');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('escapes raw HTML and blocks unsafe link and image schemes', () => {
    const { html } = renderMarkdown([
      '<script>alert(1)</script>',
      '',
      '[unsafe](javascript:alert(1))',
      '',
      '![unsafe](data:text/html,boom)',
    ].join('\n'));

    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('href="javascript:');
    expect(html).not.toContain('src="data:');
  });

  it('loads only published posts and exposes the editorial articles', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThanOrEqual(3);
    expect(posts.map((post) => post.slug)).toContain('2026-12-05-m31a-v023');
    expect(posts.map((post) => post.slug)).toContain('2026-12-05-m31a-impact-execution-aware-analysis');
    expect(posts.map((post) => post.slug)).toContain('2026-12-06-m31a-shell-environment-external-cli');
    expect(posts.map((post) => post.slug)).toContain('2026-12-07-m31a-telegram-remote-assistant');
    expect(getPostBySlug('../README')).toBeNull();
    expect(getPostBySlug('2026-12-05-m31a-v023')?.featured).toBe(true);
    expect(posts.every((post) => post.readingTime >= 1)).toBe(true);
  });

  it('loads the telegram remote assistant article cover URL, alt text, and tutorial link', () => {
    const post = getPostBySlug('2026-12-07-m31a-telegram-remote-assistant');
    expect(post?.cover).toBe('/blog/m31a-telegram-remote-assistant-illustration.jpg');
    expect(post?.coverAlt).toContain('encrypted lock tunnel');
    const rendered = renderMarkdown(post?.content || '');
    expect(rendered.html).toContain('href="/tutorials/telegram-remote-assistant"');
    expect(rendered.html).toContain('m31a remote setup');
  });

  it('loads the shell article cover URL and descriptive alt text', () => {
    const post = getPostBySlug('2026-12-06-m31a-shell-environment-external-cli');
    expect(post?.cover).toBe('/blog/m31a-shell-environment-security-illustration.webp');
    expect(post?.coverAlt).toContain('approval-protected credentials vault');
    const rendered = renderMarkdown(post?.content || '');
    expect(rendered.html).toContain('alt="M31A terminal connected to external developer command-line tools');
    expect(rendered.html).toContain('src="/blog/m31a-shell-environment-security-illustration.webp"');
  });

  it('publishes the OpenCode session continuation article with transparent feature status', () => {
    const post = getPostBySlug('2026-12-09-m31a-opencode-session-continuation');
    expect(post?.title).toContain('OpenCode Sessions');
    expect(post?.description).toContain('session history');
    expect(post?.draft).toBe(false);
    expect(post?.wordCount).toBeGreaterThan(1200);

    const rendered = renderMarkdown(post?.content || '');
    expect(rendered.html).toContain('not a claim that OpenCode session importing is already available');
    expect(rendered.html).toContain('read-only historical information');
    expect(rendered.html).toContain('Engineering Workspace');
    expect(rendered.html).toContain('OpenCode session API');
  });

  it('normalizes heading names without losing Unicode letters or numbers', () => {
    expect(slugifyHeading('M31A Impact: What Changed?')).toBe('m31a-impact-what-changed');
    expect(slugifyHeading('Überprüfung')).toBe('uberprufung');
  });
});
