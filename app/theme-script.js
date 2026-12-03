/**
 * Theme Detection Script for M31A
 * 
 * This script runs immediately in <head> to prevent flash of incorrect theme.
 * It reads the saved theme preference from localStorage or respects the
 * system prefers-color-scheme media query.
 * 
 * Loaded via <script src="/theme-script.js" /> in layout.jsx
 */

(function() {
  try {
    var theme = localStorage.getItem('m31a-theme');
    var isDark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {
    // Silently ignore errors (e.g., localStorage not available in private browsing)
  }
})();