/**
 * Theme Detection Script for M31A
 *
 * Runs synchronously in <head> before first paint to prevent theme flash.
 * Reads saved preference ('light' | 'dark' | 'system') from localStorage
 * and falls back to OS prefers-color-scheme when unset or set to 'system'.
 */
(function () {
  try {
    var theme = localStorage.getItem('m31a-theme');
    var prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark =
      theme === 'dark' || ((!theme || theme === 'system') && prefersDark);

    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
})();
