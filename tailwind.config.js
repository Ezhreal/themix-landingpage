/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'themisx': {
          'gold': '#DBB65E',
          'gold-dark': '#98702D',
          'blue-dark': '#1C3F60',
          'gray-light': '#F5F5F5',
        }
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
      }
    },
  },
  plugins: [],
} 