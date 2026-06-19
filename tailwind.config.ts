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
        darkwood: {
          DEFAULT: '#2C1A12',
          light: '#3D241A',
          dark: '#1A0F0A'
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          hover: '#B5952F'
        }
      },
      backgroundImage: {
        'hero-pattern':
          "linear-gradient(to bottom, rgba(44,26,18,0.8), rgba(44,26,18,0.9)), url('/hero.jpg')",
      }
    },
  },
  plugins: [],
}

export default config