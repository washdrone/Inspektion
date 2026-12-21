import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff3f3',
          100: '#e0e9e9',
          200: '#c2d7d9',
          300: '#9bc1c5',
          400: '#417582',
          500: '#285360',
          600: '#205563',
          700: '#102639',
          800: '#132e41',
          900: '#0b1c2b',
        },
        accent: {
          50: '#f8f9f8',
          100: '#fcedc4',
          200: '#f9dc8e',
          300: '#eace9e',
          400: '#dcbb84',
          500: '#d08a10',
          600: '#b36e0c',
          700: '#8c540e',
          800: '#6e4212',
          900: '#5a3614',
        },
        dark: {
          50: '#eff3f3',
          100: '#e4ebee',
          200: '#ced9de',
          300: '#94a3b8',
          400: '#506573',
          500: '#334958',
          600: '#1e293b',
          700: '#102639',
          800: '#132e41',
          900: '#0b1c2b',
          950: '#0b1c2b',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        display: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '800' }],
        'display-lg': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '800' }],
        'display': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-lg': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading': ['1.875rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '700' }],
        'heading-sm': ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],
      },
      maxWidth: {
        content: '1240px',
        narrow: '800px',
      },
      borderRadius: {
        'pill': '9999px',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.06), 0 16px 40px rgba(0,0,0,0.1)',
        'glow': '0 0 40px rgba(16,38,57,0.2)',
      },
    },
  },
  plugins: [],
}
export default config
