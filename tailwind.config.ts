import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'frenet-dark': '#0C005A',
        'frenet-violet': '#7B3FF3',
        'frenet-violet-light': '#DFD1FC',
        'frenet-violet-lightest': '#F2ECFE',
        'frenet-green': '#31C48D',
        'frenet-blue': '#3F83F8',
        'frenet-orange': '#F59E0B',
        'frenet-red': '#EF4444',
        'frenet-border': '#E7E6EF',
        'frenet-bg': '#F4F5F7',
        'frenet-text': '#111118',
        'frenet-text-secondary': '#6B6B8A',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
