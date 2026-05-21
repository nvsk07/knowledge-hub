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
        dark: {
          bg: '#121212',
          surface: '#1e1e1e',
          text: '#e0e0e0',
          border: '#333333'
        },
        light: {
          bg: '#f9fafb',
          surface: '#ffffff',
          text: '#111827',
          border: '#e5e7eb'
        },
        primary: {
          DEFAULT: '#6366f1', // indigo-500
          hover: '#4f46e5'    // indigo-600
        }
      }
    },
  },
  plugins: [],
}
