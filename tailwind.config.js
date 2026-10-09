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
        petrol: {
          DEFAULT: '#014E62',
          deep: '#003340',
          light: '#0A637A',
          border: 'rgba(1, 78, 98, 0.35)',
        },
        peach: {
          DEFAULT: '#FAAA8C',
          soft: '#FDE1D7',
          dark: '#E28B6D',
          hover: '#F89874',
        },
        dark: {
          DEFAULT: '#060A0D',
          surface: '#0A1015',
          card: '#0E171E',
          cardHover: '#131F29',
          border: 'rgba(255, 255, 255, 0.08)',
        }
      },
      fontFamily: {
        display: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        heading: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'bob': 'bob 3s ease-in-out infinite',
        'blink': 'blink 4s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1deg)' },
        },
        blink: {
          '0%, 90%, 100%': { opacity: '1', transform: 'scaleY(1)' },
          '95%': { opacity: '0.1', transform: 'scaleY(0.1)' },
        }
      }
    },
  },
  plugins: [],
}
