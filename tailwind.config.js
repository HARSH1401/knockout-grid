/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        arena: {
          950: '#04060a',
          900: '#080c14',
          850: '#0d131f',
          800: '#131b2c',
          700: '#1e293b',
          600: '#334155',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f1f5f9',
        },
        sport: {
          football: {
            DEFAULT: '#10B981',
            glow: 'rgba(16, 185, 129, 0.35)',
            dark: '#064e3b',
            light: '#6ee7b7'
          },
          basketball: {
            DEFAULT: '#F97316',
            glow: 'rgba(249, 115, 22, 0.35)',
            dark: '#7c2d12',
            light: '#fdba74'
          },
          f1: {
            DEFAULT: '#EF4444',
            glow: 'rgba(239, 68, 68, 0.35)',
            dark: '#7f1d1d',
            light: '#fca5a5'
          },
          cricket: {
            DEFAULT: '#3B82F6',
            glow: 'rgba(59, 130, 246, 0.35)',
            dark: '#1e3a8a',
            light: '#93c5fd'
          },
          combat: {
            DEFAULT: '#E11D48',
            glow: 'rgba(225, 29, 72, 0.35)',
            dark: '#881337',
            light: '#fda4af'
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 35s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
