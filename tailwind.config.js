/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
      },
      colors: {
        primary: '#4F46E5', // Indigo 600
        surface: '#FFFFFF',
        background: '#F8FAFC', // Slate 50
        border: '#E2E8F0', // Slate 200
        text: {
          main: '#0F172A', // Slate 900
          muted: '#64748B', // Slate 500
        },
        danger: '#EF4444'
      }
    },
  },
  plugins: [],
}
