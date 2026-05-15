/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {

      // ─── Colors ────────────────────────────────────────────────
      colors: {
        // Backgrounds
        'bg-base': '#0F0E0D',   // main page background
        'bg-surface': '#1A1917',   // cards, elevated sections
        'bg-subtle': '#242220',   // borders, dividers

        // Text
        'text-primary': '#F0EDE8',  // headlines, important copy
        'text-secondary': '#A89F94',  // body text, descriptions
        'text-muted': '#635C55',  // labels, placeholders

        // Accent (warm gold — use sparingly)
        'accent': '#C9A96E',
        'accent-dim': '#9B7A48',
        'accent-glow': 'rgba(201,169,110,0.12)',

        // Utility
        'border-subtle': '#2E2B28',
      },

      // ─── Typography ────────────────────────────────────────────
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.7' }],
        'lg': ['1.125rem', { lineHeight: '1.7' }],
        'xl': ['1.375rem', { lineHeight: '1.5' }],
        '2xl': ['1.75rem', { lineHeight: '1.3' }],
        '3xl': ['2.25rem', { lineHeight: '1.2' }],
        '4xl': ['3rem', { lineHeight: '1.1' }],
        '5xl': ['4.5rem', { lineHeight: '1.05' }],
        '6xl': ['7rem', { lineHeight: '1.0' }],
      },

      letterSpacing: {
        tighter: '-0.03em',
        tight: '-0.02em',
        normal: '0em',
        wide: '0.06em',
        wider: '0.12em',   // for ALL-CAPS labels
        widest: '0.18em',
      },

      // ─── Spacing ───────────────────────────────────────────────
      // Extends default Tailwind spacing — no overrides.
      spacing: {
        'section-sm': '80px',   // vertical section gap on mobile
        'section-lg': '120px',   // vertical section gap on desktop
      },

      // ─── Max Width ─────────────────────────────────────────────
      maxWidth: {
        'content': '1280px',   // max site width
        'copy': '640px',    // max readable text column
      },

      // ─── Border Radius ─────────────────────────────────────────
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        'pill': '9999px',
      },

      // ─── Animation ─────────────────────────────────────────────
      // Framer Motion handles complex animations.
      // These are only for simple CSS transitions.
      transitionDuration: {
        DEFAULT: '300ms',
        fast: '150ms',
        slow: '600ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'ease-out-soft': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },

    },
  },
  plugins: [],
};