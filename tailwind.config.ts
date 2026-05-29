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
        'gold-bright': '#F5C842',
        'gold-mid':    '#C9A84C',
        'gold-dark':   '#7A5C00',
        'dark-bg':     '#060608',
        'dark-surface':'#111118',
        'text-primary':'#F0E6C8',
        'text-muted':  '#A89060',
      },
      fontFamily: {
        cinzel:    ['var(--font-cinzel)', 'serif'],
        rajdhani:  ['var(--font-rajdhani)', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
