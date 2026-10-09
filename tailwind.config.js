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
        // Deep blue (authoritative, deeper than old petrol)
        petrol: {
          DEFAULT: '#061838',
          deep: '#030D20',
          light: '#0A2554',
          border: 'rgba(6, 24, 56, 0.25)',
        },
        deepBlue: {
          DEFAULT: '#061838',
          dark: '#030D20',
          light: '#0A2554',
        },
        // Accent blue: #2563EB (replaces old peach/orange)
        peach: {
          DEFAULT: '#2563EB',
          soft: '#DBEAFE',
          dark: '#1D4ED8',
          hover: '#1E40AF',
        },
        blueAccent: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          subtle: '#EFF6FF',
          border: 'rgba(37, 99, 235, 0.3)',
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
