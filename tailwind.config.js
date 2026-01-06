/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode base colors
        dark: {
          900: '#0a0a0f',
          800: '#101018',
          700: '#1a1a2e',
          600: '#16213e',
        },
        // Purple neon accent
        neon: {
          purple: '#a855f7',
          violet: '#8b5cf6',
          pink: '#ec4899',
          blue: '#6366f1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'blob': 'blob 7s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': {
            textShadow: '0 0 10px #a855f7, 0 0 20px #a855f7, 0 0 30px #a855f7',
          },
          '100%': {
            textShadow: '0 0 20px #ec4899, 0 0 30px #ec4899, 0 0 40px #ec4899',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blob: {
          '0%, 100%': {
            transform: 'translate(0, 0) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
        },
      },
    },
  },
  plugins: [],
}
