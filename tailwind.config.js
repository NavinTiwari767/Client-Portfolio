/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00f0ff', // Cyber Cyan
          dark: '#00b8cc',
          light: '#80f8ff',
        },
        cyber: {
          cyan: '#00f0ff',
          pink: '#ff007f',
          purple: '#9d4edd',
          black: '#030303',
          darker: '#08080c',
          'dark-card': '#0e0e16',
          'glow-green': '#00ff66',
        },
        dark: {
          DEFAULT: '#030303',
          lighter: '#0e0e16',
          card: '#0f0f18',
          nav: '#0a0a0f'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['Fira Code', 'Space Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-fast': 'pulse-fast 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glitch': 'glitch 1s linear infinite',
        'scanline': 'scanline 6s linear infinite',
        'matrix-fade': 'matrix-fade 2s ease-in-out infinite',
        'cyber-glow': 'cyber-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'pulse-fast': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'cyber-glow': {
          '0%': { boxShadow: '0 0 10px rgba(0, 240, 255, 0.4), 0 0 20px rgba(0, 240, 255, 0.2)' },
          '100%': { boxShadow: '0 0 25px rgba(255, 0, 127, 0.6), 0 0 40px rgba(255, 0, 127, 0.3)' },
        }
      }
    },
  },
  plugins: [],
}
