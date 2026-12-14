import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { siteConfig } from '@/lib/site-config';

describe('Theme Toggle & Site Configuration', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('validates siteConfig metadata and external links', () => {
    expect(siteConfig.name).toBe('M31A');
    expect(siteConfig.fullName).toBe('Mubasshira 31 Autonomous');
    expect(siteConfig.version).toBe('0.2.4');
    expect(siteConfig.links.github).toBe('https://github.com/eshanized/M31A');
    expect(siteConfig.links.docs).toBe('https://eshanized.is-a.dev/M31A/');
    expect(siteConfig.links.impactGuide).toBe('https://eshanized.is-a.dev/M31A/docs/guides/impact-analysis');
    expect(siteConfig.links.telegramGuide).toBe('https://eshanized.is-a.dev/M31A/docs/integrations/telegram-remote-assistant');

    const navNames = siteConfig.navigation.map((n) => n.name);
    expect(navNames).toContain('Features');
    expect(navNames).toContain('Extensions');
    expect(navNames).toContain('Architecture');
    expect(navNames).toContain('Announcements');
    expect(navNames).toContain('Changelog');
    expect(navNames).toContain('Community');
  });

  it('toggles dark mode class on document element when clicked', () => {
    render(<ThemeToggle />);
    const toggleBtn = screen.getByRole('button', { name: /theme/i });

    // Initial click should toggle from system/light to dark
    fireEvent.click(toggleBtn);
    expect(localStorage.getItem('m31a-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Second click should toggle from dark to light
    fireEvent.click(toggleBtn);
    expect(localStorage.getItem('m31a-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('opens context menu to select system theme', () => {
    render(<ThemeToggle />);
    const toggleBtn = screen.getByRole('button', { name: /theme/i });

    // Right-click to open options dropdown
    fireEvent.contextMenu(toggleBtn);

    const systemBtn = screen.getByRole('button', { name: /^system$/i });
    expect(systemBtn).toBeInTheDocument();

    fireEvent.click(systemBtn);
    expect(localStorage.getItem('m31a-theme')).toBe('system');
  });

  it('switches from active system dark mode directly to light mode on click', () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = () => ({
      matches: true,
      media: '(prefers-color-scheme: dark)',
      addEventListener: () => {},
      removeEventListener: () => {},
    });

    try {
      render(<ThemeToggle />);
      const toggleBtn = screen.getByRole('button', { name: /theme/i });
      fireEvent.click(toggleBtn);
      expect(localStorage.getItem('m31a-theme')).toBe('light');
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });
});
