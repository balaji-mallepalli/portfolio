import type { Config } from 'tailwindcss';

/*
 * Design tokens — "F1 timing screen at dusk".
 * Cool graphite surfaces, one accent (MP4/5 livery red), livery off-white as the second voice.
 * Values live as CSS variables in app/globals.css so the 3D scene and CSS share them.
 */
const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surfaces, deepest to most raised
        pit: 'rgb(var(--pit-rgb) / <alpha-value>)', // deepest: header, preloader, footer
        page: 'var(--page)',
        card: 'var(--card)',
        raised: 'var(--raised)',
        line: 'var(--line)', // hairline borders
        // Text roles
        fg: 'var(--fg)',
        'fg-2': 'var(--fg-2)',
        'fg-3': 'var(--fg-3)',
        // The one accent
        livery: {
          DEFAULT: 'var(--livery)',
          hover: 'var(--livery-hover)',
        },
        positive: 'var(--positive)',
        negative: 'var(--negative)',
      },
      fontFamily: {
        ui: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Type scale (size / line height)
        meta: ['0.75rem', { lineHeight: '1rem' }], // 12
        caption: ['0.8125rem', { lineHeight: '1.25rem' }], // 13
        body: ['0.9375rem', { lineHeight: '1.5rem' }], // 15
        lead: ['1.125rem', { lineHeight: '1.75rem' }], // 18
        'title-sm': ['1.375rem', { lineHeight: '1.75rem' }], // 22
        // The display font is expanded, so its sizes sit lower than a condensed face would need.
        title: ['2.25rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }], // 36
        'title-lg': ['3rem', { lineHeight: '1.05', letterSpacing: '-0.015em' }], // 48
        hero: ['4.5rem', { lineHeight: '1', letterSpacing: '-0.02em' }], // 72
        figure: ['4rem', { lineHeight: '1' }], // 64 condensed
      },
      borderRadius: {
        tag: '4px',
        control: '8px',
        card: '12px',
        panel: '16px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        fast: '150ms',
        enter: '400ms',
      },
      maxWidth: {
        content: '76rem', // 1216
      },
    },
  },
  plugins: [],
};

export default config;
