'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Table of contents for a single article.
 *
 * Desktop: a sticky sheet panel beside the article with scrollspy — the
 * section currently being read is marked, and the panel keeps it in view.
 * Mobile: the same sheet collapses to a single summary bar so the reader
 * reaches the article in one tap instead of scrolling a wall of links.
 * Tapping a link on mobile closes the sheet again.
 */
export default function ArticleToc({ headings }) {
  const navRef = useRef(null);
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState(headings[0]?.id);

  // Mobile starts collapsed; desktop (and the server render) starts open.
  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches) setOpen(false);
  }, []);

  // Scrollspy: mark the heading crossing the reading band near the top.
  useEffect(() => {
    const sections = headings
      .map((heading) => document.getElementById(heading.id))
      .filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [headings]);

  // Keep the active link centred inside the panel's own scrollport.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !activeId) return;
    const link = [...nav.querySelectorAll('a')].find(
      (anchor) => anchor.getAttribute('href') === `#${activeId}`,
    );
    if (!link) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const delta = linkRect.top - navRect.top - (navRect.height / 2 - linkRect.height / 2);
    if (Math.abs(delta) < 4) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nav.scrollTo({ top: nav.scrollTop + delta, behavior: reduced ? 'auto' : 'smooth' });
  }, [activeId]);

  const closeOnMobile = () => {
    if (window.matchMedia('(max-width: 900px)').matches) setOpen(false);
  };

  if (!headings.length) return null;

  return (
    <details
      className="blog-toc-sheet"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="blog-toc-summary">
        <span>In this article</span>
        <span className="blog-toc-summary-count">
          {headings.length} sections
          <ChevronDown className="blog-toc-chevron" aria-hidden="true" />
        </span>
      </summary>
      <nav ref={navRef} className="blog-toc blog-toc-editorial" aria-label="On this page">
        <p className="blog-reading-sidebar-label blog-toc-label">
          <span>In this article</span>
          <span className="blog-toc-count">{headings.length} sections</span>
        </p>
        <ol>
          {headings.map((heading, index) => {
            const isActive = heading.id === activeId;
            return (
              <li key={heading.id}>
                <a
                  href={'#' + heading.id}
                  className={`${heading.level === 3 ? 'is-nested' : ''} ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={closeOnMobile}
                >
                  <span className="blog-toc-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="blog-toc-title">{heading.title}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </details>
  );
}
