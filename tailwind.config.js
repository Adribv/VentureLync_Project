/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        'neon-blue': '#00BFFF',
        'neon-purple': '#A259FF',
        'dark-bg': '#0D0D0F',
        'light-text': '#EAEAEA'
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        'slide-up': {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        },
        'shine': {
          '0%': { left: '-100%' },
          '100%': { left: '150%' }
        }
      },
      animation: {
        'fade-in': 'fade-in 500ms ease-out both',
        'slide-up': 'slide-up 500ms ease-out both',
        'float': 'float 3s ease-in-out infinite',
        'shine': 'shine 1.2s linear'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
