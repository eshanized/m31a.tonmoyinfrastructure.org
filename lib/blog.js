import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const BLOG_DIRECTORY = path.join(process.cwd(), 'content', 'blog');
const WORDS_PER_MINUTE = 220;

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseScalar(raw) {
  const value = raw.trim();
  if (!value) return '';
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null' || value === '~') return null;
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value);
    } catch {
      throw new Error('Invalid double-quoted frontmatter value: ' + value);
    }
  }
  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replaceAll("''", "'");
  }
  if (value.startsWith('[') && value.endsWith(']')) {
    return value.slice(1, -1).split(',').map((part) => parseScalar(part)).filter((part) => part !== '');
  }
  return value;
}

export function parseFrontmatter(source, sourceName = 'Markdown file') {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    throw new Error(sourceName + ' must begin with YAML frontmatter delimited by ---');
  }

  const metadata = {};
  let activeArrayKey = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const arrayItem = line.match(/^\s+-\s+(.*)$/);
    if (arrayItem && activeArrayKey) {
      metadata[activeArrayKey].push(parseScalar(arrayItem[1]));
      continue;
    }

    const field = line.match(/^([A-Za-z][A-Za-z0-9_-]*):(?:\s*(.*))?$/);
    if (!field) {
      throw new Error(sourceName + ' contains unsupported YAML frontmatter syntax: ' + line);
    }

    const key = field[1];
    if (Object.hasOwn(metadata, key)) {
      throw new Error(sourceName + ' contains duplicate frontmatter field: ' + key);
    }
    const rawValue = field[2] ?? '';
    if (rawValue.trim() === '') {
      metadata[key] = [];
      activeArrayKey = key;
    } else {
      metadata[key] = parseScalar(rawValue);
      activeArrayKey = null;
    }
  }

  return { metadata, content: source.slice(match[0].length).trim() };
}

export function slugifyHeading(value) {
  return String(value).toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

function safeUrl(value, { image = false } = {}) {
  const url = String(value || '').trim();
  if (!url || /^(?:javascript|data|vbscript):/i.test(url)) return null;
  if (/^(?:https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i.test(url)) {
    if (image && /^(?:mailto:|tel:|#)/i.test(url)) return null;
    return url;
  }
  return null;
}

function renderInline(value) {
  const fence = String.fromCharCode(96);
  const tokens = [];
  const protect = (html) => {
    const token = '\uE000' + tokens.length + '\uE001';
    tokens.push(html);
    return token;
  };

  let text = String(value);
  const inlineCode = new RegExp(fence + '([^' + fence + ']+)' + fence, 'g');
  text = text.replace(inlineCode, (_match, code) => protect('<code>' + escapeHtml(code.trim()) + '</code>'));
  text = text.replace(/!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)/g, (_match, alt, rawUrl, title) => {
    const src = safeUrl(rawUrl, { image: true });
    if (!src) return protect(escapeHtml(alt));
    const titleAttribute = title ? ' title="' + escapeHtml(title) + '"' : '';
    return protect('<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '"' + titleAttribute + ' loading="lazy" decoding="async" />');
  });
  text = text.replace(/\[([^\]]+)\]\((\S+?)(?:\s+"([^"]*)")?\)/g, (_match, label, rawUrl, title) => {
    const href = safeUrl(rawUrl);
    if (!href) return protect(escapeHtml(label));
    const external = /^https?:\/\//i.test(href);
    const titleAttribute = title ? ' title="' + escapeHtml(title) + '"' : '';
    const externalAttributes = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return protect('<a href="' + escapeHtml(href) + '"' + titleAttribute + externalAttributes + '>' + renderInline(label) + '</a>');
  });

  text = escapeHtml(text);
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/(^|[^_])_([^_\n]+)_(?!_)/g, '$1<em>$2</em>');

  return text.replace(/\uE000(\d+)\uE001/g, (_match, index) => tokens[Number(index)] ?? '');
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
}

function renderBlocks(markdown, headings, slugCounts) {
  const lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  const fenceCharacter = String.fromCharCode(96);
  const fencePattern = new RegExp('^ {0,3}(' + fenceCharacter + '{3,}|~{3,})(.*)$');

  for (let index = 0; index < lines.length;) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }

    const fence = line.match(fencePattern);
    if (fence) {
      const marker = fence[1];
      const language = (fence[2].trim().split(/\s+/)[0] || '').replace(/[^A-Za-z0-9_+-]/g, '').toLowerCase();
      index += 1;
      const codeLines = [];
      const closingFence = new RegExp('^ {0,3}' + marker[0] + '{' + marker.length + ',}\\s*$');
      while (index < lines.length && !closingFence.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const className = language ? ' class="language-' + language + '"' : '';
      const label = language ? '<span class="blog-code-language">' + escapeHtml(language) + '</span>' : '';
      html.push('<div class="blog-code-block">' + label + '<pre><code' + className + '>' + escapeHtml(codeLines.join('\n')) + '</code></pre></div>');
      continue;
    }

    const heading = line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2].replace(/\\([#*_[\]()])/g, '$1');
      const baseId = slugifyHeading(title) || 'section';
      const count = (slugCounts.get(baseId) || 0) + 1;
      slugCounts.set(baseId, count);
      const id = count === 1 ? baseId : baseId + '-' + count;
      headings.push({ level, title, id });
      html.push('<h' + level + ' id="' + id + '">' + renderInline(title) + '</h' + level + '>');
      index += 1;
      continue;
    }

    if (/^ {0,3}(?:-{3,}|_{3,}|\*{3,})\s*$/.test(line)) {
      html.push('<hr />');
      index += 1;
      continue;
    }

    if (/^ {0,3}>/.test(line)) {
      const quoteLines = [];
      while (index < lines.length && /^ {0,3}>/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^ {0,3}> ?/, ''));
        index += 1;
      }
      html.push('<blockquote>' + renderBlocks(quoteLines.join('\n'), headings, slugCounts) + '</blockquote>');
      continue;
    }

    if (index + 1 < lines.length && line.includes('|') && isTableSeparator(lines[index + 1])) {
      const headers = splitTableRow(line);
      const alignments = splitTableRow(lines[index + 1]).map((cell) => {
        if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
        if (cell.endsWith(':')) return 'right';
        return 'left';
      });
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim() && lines[index].includes('|')) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      const headerHtml = headers.map((cell, cellIndex) => '<th style="text-align:' + (alignments[cellIndex] || 'left') + '">' + renderInline(cell) + '</th>').join('');
      const bodyHtml = rows.map((row) => '<tr>' + headers.map((_cell, cellIndex) => '<td style="text-align:' + (alignments[cellIndex] || 'left') + '">' + renderInline(row[cellIndex] || '') + '</td>').join('') + '</tr>').join('');
      html.push('<div class="blog-table-wrap"><table><thead><tr>' + headerHtml + '</tr></thead><tbody>' + bodyHtml + '</tbody></table></div>');
      continue;
    }

    const listMatch = line.match(/^ {0,3}([-+*]|\d+[.)])\s+(.*)$/);
    if (listMatch) {
      const ordered = /^\d/.test(listMatch[1]);
      const items = [];
      while (index < lines.length) {
        const item = lines[index].match(/^ {0,3}([-+*]|\d+[.)])\s+(.*)$/);
        if (!item || /^\d/.test(item[1]) !== ordered) break;
        let value = item[2];
        const task = value.match(/^\[([ xX])\]\s+(.*)$/);
        if (task) {
          const checked = task[1].toLowerCase() === 'x';
          value = '<span class="blog-task"><span class="blog-task-box' + (checked ? ' is-checked' : '') + '" aria-hidden="true">' + (checked ? '✓' : '') + '</span>' + renderInline(task[2]) + '</span>';
        } else {
          value = renderInline(value);
        }
        items.push('<li>' + value + '</li>');
        index += 1;
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push('<' + tag + '>' + items.join('') + '</' + tag + '>');
      continue;
    }

    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() && !fencePattern.test(lines[index]) &&
      !/^ {0,3}(?:#{1,6}\s|>|([-+*]|\d+[.)])\s+|(?:-{3,}|_{3,}|\*{3,})\s*$)/.test(lines[index]) &&
      !(index + 1 < lines.length && lines[index].includes('|') && isTableSeparator(lines[index + 1]))) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    html.push('<p>' + renderInline(paragraph.join(' ')) + '</p>');
  }

  return html.join('\n');
}

export function renderMarkdown(markdown) {
  const headings = [];
  return { html: renderBlocks(markdown, headings, new Map()), headings };
}

function countWords(text) {
  return (String(text).match(/\b[\p{L}\p{N}][\p{L}\p{N}'’-]*\b/gu) || []).length;
}

function readTimeFor(content) {
  return Math.max(1, Math.ceil(countWords(content) / WORDS_PER_MINUTE));
}

function isValidDateOnly(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day;
}

function validatePost(metadata, slug, filename) {
  for (const required of ['title', 'description', 'date', 'author']) {
    if (typeof metadata[required] !== 'string' || !metadata[required].trim()) {
      throw new Error(filename + ' is missing required frontmatter field "' + required + '"');
    }
  }
  if (!isValidDateOnly(metadata.date)) {
    throw new Error(filename + ' must use a real YYYY-MM-DD publication date');
  }
  if (metadata.updated !== undefined && !isValidDateOnly(metadata.updated)) {
    throw new Error(filename + ' must use a real YYYY-MM-DD update date');
  }
  if (metadata.updated && metadata.updated < metadata.date) {
    throw new Error(filename + ' has an update date earlier than its publication date');
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(filename + ' has an invalid slug; use lowercase letters, numbers, and hyphens');
  }
  const tags = Array.isArray(metadata.tags) ? metadata.tags : [];
  if (tags.some((tag) => typeof tag !== 'string' || !tag.trim())) {
    throw new Error(filename + ' contains an invalid tags list');
  }
  if (metadata.cover && !safeUrl(metadata.cover, { image: true })) {
    throw new Error(filename + ' has an unsafe cover image URL');
  }
  if (metadata.coverAlt !== undefined &&
      (typeof metadata.coverAlt !== 'string' || !metadata.coverAlt.trim())) {
    throw new Error(filename + ' must provide non-empty coverAlt text');
  }
  if (metadata.cover && (typeof metadata.coverAlt !== 'string' || !metadata.coverAlt.trim())) {
    throw new Error(filename + ' must provide coverAlt when a cover image is configured');
  }
  if (metadata.seoTitle !== undefined &&
      (typeof metadata.seoTitle !== 'string' || !metadata.seoTitle.trim())) {
    throw new Error(filename + ' must provide a non-empty seoTitle when configured');
  }
}

export function getPosts({ includeDrafts = false } = {}) {
  let filenames;
  try {
    filenames = readdirSync(BLOG_DIRECTORY).filter((file) => file.endsWith('.md')).sort();
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    throw error;
  }

  const posts = filenames.map((filename) => {
    const slug = filename.slice(0, -3);
    const source = readFileSync(path.join(BLOG_DIRECTORY, filename), 'utf8');
    const parsed = parseFrontmatter(source, filename);
    validatePost(parsed.metadata, slug, filename);
    const metadata = parsed.metadata;
    const tags = Array.isArray(metadata.tags) ? metadata.tags : [];
    return {
      slug,
      title: metadata.title.trim(),
      seoTitle: typeof metadata.seoTitle === 'string' ? metadata.seoTitle.trim() : null,
      description: metadata.description.trim(),
      date: metadata.date,
      updated: typeof metadata.updated === 'string' ? metadata.updated : metadata.date,
      author: metadata.author.trim(),
      category: typeof metadata.category === 'string' && metadata.category.trim() ? metadata.category.trim() : 'Engineering',
      tags,
      cover: metadata.cover || null,
      coverAlt: typeof metadata.coverAlt === 'string' ? metadata.coverAlt.trim() : '',
      featured: metadata.featured === true,
      draft: metadata.draft === true,
      content: parsed.content,
      readingTime: readTimeFor(parsed.content),
      wordCount: countWords(parsed.content),
    };
  });

  return posts.filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getPostBySlug(slug) {
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  return getPosts().find((post) => post.slug === slug) || null;
}

export function getPublishedBlogStats() {
  const posts = getPosts();
  return { postCount: posts.length, wordCount: posts.reduce((total, post) => total + post.wordCount, 0) };
}
