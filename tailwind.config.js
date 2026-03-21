/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./script.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',    // 파란색
        secondary: '#10b981',  // 초록색
        accent: '#f59e0b',     // 주황색
        dark: '#1f2937',       // 어두운 회색
        light: '#f9fafb',      // 밝은 회색
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
