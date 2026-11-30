/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        stone: {
          50: '#FAFAF8',
          100: '#F3F1EC',
          200: '#EAE6DF',
          300: '#E2DED6',
        },
        ink: {
          DEFAULT: '#202020',
          muted: '#666666',
          soft: '#8A857D',
        },
        terracotta: {
          DEFAULT: '#E65C3A',
          ink: '#B9452A',
          light: '#F08A6E',
          soft: '#FDF1ED',
        },
        brand: {
          50: '#FDF1ED',
          100: '#FCE0D8',
          200: '#F8C1B2',
          300: '#F08A6E',
          400: '#E65C3A',
          500: '#E65C3A',
          600: '#B9452A',
          700: '#9B3821',
          800: '#7D2D1B',
          900: '#5E2214',
        },
        charcoal: {
          950: '#1B1A18',
          900: '#202020',
          850: '#262523',
          800: '#2E2D2A',
          700: '#42403C',
          600: '#666666',
        }
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      boxShadow: {
        editorial: '0 1px 2px rgba(32, 32, 32, 0.04), 0 8px 24px rgba(32, 32, 32, 0.06)',
        'editorial-lg': '0 2px 4px rgba(32, 32, 32, 0.05), 0 18px 40px rgba(32, 32, 32, 0.10)',
      }
    },
  },
  plugins: [],
}
