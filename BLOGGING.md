# Publishing the M31A engineering journal

The public journal is generated from Markdown files at build time. There is no database, CMS account, or runtime publishing service.

## Add a post

1. Create a lowercase, hyphen-separated `.md` file in `content/blog/`. The filename becomes the public URL slug.
2. Add the required YAML frontmatter.
3. Write the article using the Markdown features listed below.
4. Commit the Markdown file. The website build discovers published posts and generates `/blog/<slug>/`, sitemap entries, and the RSS feed at `/feed.xml`.

Example frontmatter:

~~~yaml
---
title: "A clear article title"
description: "A concise summary for search and article previews."
date: "2026-12-05"
author: "Eshan Roy"
category: "Engineering"
tags:
  - M31A
  - Engineering
featured: false
draft: false
updated: "2026-12-05"
cover: "/blog/example-cover.webp"
coverAlt: "An illustrative image showing the subject of the article."
---
~~~

Required fields: `title`, `description`, `date` (`YYYY-MM-DD`), and `author`.

Optional fields: `category`, `tags`, `cover`, `coverAlt`, `featured`, `draft`, and `updated`. When `cover` is set, `coverAlt` is required and must describe the image for screen readers and social previews. Store local cover artwork under `public/blog/`. A post with `draft: true` is excluded from the public listing, static route generation, sitemap, and RSS feed.

## Supported Markdown

The bundled renderer supports headings, paragraphs, emphasis, inline code, fenced code blocks with language labels, links, images, blockquotes, ordered and unordered lists, task-list markers, horizontal rules, and GitHub-style pipe tables. Raw HTML is escaped rather than executed. Links and images reject unsafe URL schemes.

## Editorial standards

- Describe released behavior as shipped only when it is present in the current code or release notes.
- Distinguish current capabilities from roadmap work, experiments, and proposals.
- Prefer direct technical explanation over unsupported performance, security, or competitive claims.
- State language, provider, and analysis limitations where relevant.
- Link to the implementation, documentation, issue, or release that supports specific technical details.
- Do not publish credentials, private customer data, or unreviewed security-sensitive details.

## Publishing checklist

- [ ] Title, summary, date, author, category, and tags are accurate.
- [ ] The slug is unique and the Markdown filename is stable.
- [ ] Draft-only material is marked `draft: true`.
- [ ] Links and image paths are checked.
- [ ] Every article image has useful alt text; configured cover images also have `coverAlt` metadata.
- [ ] Code examples are complete and safe to copy.
- [ ] Product claims match the current release and changelog.
- [ ] The production build, lint, unit tests, and route checks pass.
