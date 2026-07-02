/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        industrial: {
          950: '#070B12',
          900: '#0B111D',
          850: '#101827',
          800: '#162033',
          700: '#223049',
          steel: '#8BA3C7',
        },
      },
      boxShadow: {
        glow: '0 20px 80px rgba(37, 99, 235, 0.18)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
