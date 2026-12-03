/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      /* ---- COLOR RAMP ------------------------------------------------
         base/surface = page & raised surfaces, ink = text levels,
         accent (cyan) <10% of surface, accent-2 violet inside gradients
         only, live green reserved for status dots.                        */
      colors: {
        'bg-base': 'rgb(var(--bg-base) / <alpha-value>)',
        'bg-2': 'rgb(var(--bg-2) / <alpha-value>)',
        'bg-3': 'rgb(var(--bg-3) / <alpha-value>)',
        'ink': 'rgb(var(--ink) / <alpha-value>)',
        'ink-2': 'rgb(var(--ink-2) / <alpha-value>)',
        'ink-3': 'rgb(var(--ink-3) / <alpha-value>)',
        'cyan': 'rgb(var(--cyan) / <alpha-value>)',
        'cyan-dk': 'rgb(var(--cyan-dk) / <alpha-value>)',
        'purple': 'rgb(var(--purple) / <alpha-value>)',
        'purple-lt': 'rgb(var(--purple-lt) / <alpha-value>)',
        'neon': 'rgb(var(--neon) / <alpha-value>)',
        'border-glow': 'var(--border-glow)',
        'line': 'var(--line)',
      },

      /* ---- TYPE — one ratio (major third, 1.25) --------------------- */
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'step--1': ['0.833rem', { lineHeight: '1.25rem' }],
        'step-0': ['1rem', { lineHeight: '1.6rem' }],
        'step-1': ['1.25rem', { lineHeight: '1.75rem' }],
        'step-2': ['1.563rem', { lineHeight: '2rem' }],
        'step-3': ['1.953rem', { lineHeight: '2.35rem', letterSpacing: '-0.01em' }],
        'step-4': ['2.441rem', { lineHeight: '2.75rem', letterSpacing: '-0.02em' }],
        'step-5': ['3.052rem', { lineHeight: '3.3rem', letterSpacing: '-0.02em' }],
        'step-6': ['3.815rem', { lineHeight: '4rem', letterSpacing: '-0.03em' }],
      },

      /* ---- SPACE — 4px base (Tailwind default) + section rhythm ----- */
      spacing: {
        section: 'clamp(4.5rem, 9vw, 7rem)',
        gutter: 'clamp(1.25rem, 6vw, 6rem)',
      },

      /* ---- FORM — one box radius, one control radius, pills --------- */
      borderRadius: {
        card: '1rem',
        ctl: '0.75rem',
        pill: '9999px',
      },

      /* ---- SHADOW — one ambient lift + one accent glow --------------- */
      boxShadow: {
        card: '0 24px 60px -28px rgba(0,0,0,0.8)',
        glow: '0 0 0 1px rgba(34,211,238,0.18), 0 24px 60px -28px rgba(0,0,0,0.8)',
        'glow-sm': '0 0 24px -6px rgba(34,211,238,0.4)',
      },

      /* ---- MOTION — 3 durations, 2 easings -------------------------- */
      transitionDuration: { fast: '120ms', DEFAULT: '220ms', slow: '420ms' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
        inout: 'cubic-bezier(0.2, 0, 0, 1)',
      },

      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        scrollLine: {
          '0%,100%': { transform: 'scaleY(1)', opacity: '1' },
          '50%': { transform: 'scaleY(0.4)', opacity: '0.4' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0.75' },
          '50%': { transform: 'translate3d(3%,-4%,0) scale(1.08)', opacity: '1' },
        },
        gridpan: {
          '0%': { backgroundPosition: '0px 0px' },
          '100%': { backgroundPosition: '56px 56px' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        'scroll-line': 'scrollLine 2s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.6s cubic-bezier(0.16,1,0.3,1) both',
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        gridpan: 'gridpan 24s linear infinite',
      },
    },
  },
  plugins: [],
}
