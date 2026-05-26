/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDF8E1',
          100: '#FAF0B8',
          200: '#F5E070',
          300: '#F0D060',
          400: '#D4AF37',
          500: '#B8942A',
          600: '#8B6914',
          700: '#5C4309',
          800: '#2E2004',
          light: '#F0D060',
          DEFAULT: '#D4AF37',
          dark: '#8B6914',
        },
        cosmic: {
          black: '#04020a',
          dark: '#08041A',
          purple: '#0D0520',
          deep: '#1B0A3C',
        }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        grotesk: ['Space Grotesk', 'sans-serif'],
        serif: ["Cinzel", "Playfair Display", "Georgia", "serif"],
        sans: ["Space Grotesk", "Plus Jakarta Sans", "Inter", "sans-serif"],
        arabic: ["Cairo", "Amiri", "serif"],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'warp': 'warp 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'ticker': 'ticker 60s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,175,55,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212,175,55,0.6), 0 0 80px rgba(212,175,55,0.2)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        warp: {
          '0%': { transform: 'scale(0.1)', opacity: '0' },
          '60%': { opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backdropBlur: {
        'cosmic': '20px',
      }
    }
  },
  plugins: [],
}
