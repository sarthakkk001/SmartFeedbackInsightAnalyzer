/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          900: '#0c4a6e',
          dark: '#0b1329',
          navy: '#0f172a',
          sidebar: '#0d1527',
          card: '#162238',
          border: '#1e293b',
          blue: '#2563eb',
          accent: '#38bdf8',
        },
        sentiment: {
          positive: '#10b981',
          neutral: '#3b82f6',
          negative: '#ef4444',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
