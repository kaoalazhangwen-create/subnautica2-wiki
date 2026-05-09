import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          darkest: '#050d1a',
          dark:    '#0a1628',
          mid:     '#0d2040',
          blue:    '#1a3a6b',
          light:   '#2563eb',
          cyan:    '#00d4ff',
          teal:    '#00b4d8',
          glow:    '#7dd3fc',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, #050d1a 0%, #0a1628 40%, #0d2040 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease-out',
        'slide-up':   'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      typography: {
        ocean: {
          css: {
            '--tw-prose-body':         '#cbd5e1',
            '--tw-prose-headings':     '#f1f5f9',
            '--tw-prose-links':        '#00d4ff',
            '--tw-prose-bold':         '#f1f5f9',
            '--tw-prose-code':         '#00d4ff',
            '--tw-prose-pre-bg':       '#0d2040',
            '--tw-prose-bullets':      '#00d4ff',
            '--tw-prose-counters':     '#00d4ff',
            '--tw-prose-hr':           '#1a3a6b',
            '--tw-prose-quotes':       '#94a3b8',
            '--tw-prose-quote-borders':'#1a3a6b',
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
