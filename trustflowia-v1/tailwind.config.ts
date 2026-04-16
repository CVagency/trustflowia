import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05060a',
          900: '#0a0c14',
          800: '#12141e',
          700: '#1a1d2b',
        },
        trust: {
          50: '#eefbff',
          100: '#d7f4ff',
          200: '#b6ecff',
          300: '#82deff',
          400: '#46c7ff',
          500: '#1aa8ff',
          600: '#0087e6',
          700: '#006bb8',
          800: '#065a97',
          900: '#0b4b7d',
          950: '#072f53',
        },
        accent: {
          lime: '#c6ff3d',
          amber: '#ffb020',
          coral: '#ff5d5d',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'mesh-trust':
          'radial-gradient(ellipse 80% 50% at 20% 0%, rgba(26,168,255,0.25), transparent), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(198,255,61,0.12), transparent), radial-gradient(ellipse 70% 60% at 50% 100%, rgba(7,47,83,0.8), transparent)',
        'grain':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
