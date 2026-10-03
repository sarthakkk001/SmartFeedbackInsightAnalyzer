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
