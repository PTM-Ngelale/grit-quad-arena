import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'grit-black':  '#0D0D0D',
        'grit-orange': '#CC1111',
        'grit-sand':   '#C9A96E',
        'grit-white':  '#F2EDE6',
        'grit-grey':   '#1A1A1A',
        'grit-muted':  '#A19B93',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body:    ['var(--font-body)',    'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
