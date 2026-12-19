/**
 * Theme bootstrap for the M31A website.
 * New visitors see the light editorial theme by default; an explicit saved
 * preference (including System) is always respected.
 */
(function () {
  try {
    var theme = localStorage.getItem('m31a-theme') || 'light';
    var prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = theme === 'dark' || (theme === 'system' && prefersDark);

    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
})();
