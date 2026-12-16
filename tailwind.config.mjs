/** @type {import('tailwindcss').Config} */

function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgb(var(${variableName}) / ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './content/**/*.{js,jsx,md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: withOpacity('--background'),
          soft: withOpacity('--background-soft'),
          dark: withOpacity('--background-dark'),
        },
        surface: {
          DEFAULT: withOpacity('--surface'),
          muted: withOpacity('--surface-muted'),
          subtle: withOpacity('--surface-subtle'),
          dark: withOpacity('--surface-dark'),
          card: withOpacity('--surface-card'),
        },
        foreground: {
          DEFAULT: withOpacity('--foreground'),
          muted: withOpacity('--foreground-muted'),
          subtle: withOpacity('--foreground-subtle'),
          inverse: withOpacity('--foreground-inverse'),
        },
        border: {
          DEFAULT: withOpacity('--border'),
          strong: withOpacity('--border-strong'),
          subtle: withOpacity('--border-subtle'),
          dark: withOpacity('--border-dark'),
        },
        primary: {
          DEFAULT: withOpacity('--primary'),
          hover: withOpacity('--primary-hover'),
          foreground: withOpacity('--primary-foreground'),
        },
        accent: {
          DEFAULT: withOpacity('--accent'),
          hover: withOpacity('--accent-hover'),
          subtle: withOpacity('--accent-subtle'),
          foreground: withOpacity('--accent-foreground'),
        },
        success: {
          DEFAULT: withOpacity('--success'),
          subtle: withOpacity('--success-subtle'),
        },
        warning: {
          DEFAULT: withOpacity('--warning'),
          subtle: withOpacity('--warning-subtle'),
        },
        redline: {
          DEFAULT: withOpacity('--redline'),
          hover: withOpacity('--redline-hover'),
          subtle: withOpacity('--redline-subtle'),
          foreground: withOpacity('--redline-foreground'),
        },
        everblush: {
          red: withOpacity('--eb-red'),
          green: withOpacity('--eb-green'),
          yellow: withOpacity('--eb-yellow'),
          blue: withOpacity('--eb-blue'),
          magenta: withOpacity('--eb-magenta'),
          cyan: withOpacity('--eb-cyan'),
        },
      },
      borderRadius: {
        small: '6px',
        medium: '8px',
        large: '12px',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
        display: ['var(--font-barlow-condensed)', 'Barlow Condensed', 'Arial Narrow', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'IBM Plex Mono', 'monospace'],
      },
      maxWidth: {
        container: '1440px',
      },
      transitionTimingFunction: {
        field: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.18s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        marquee: 'marquee 48s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};
