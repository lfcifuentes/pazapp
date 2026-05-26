/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #1e3a8a 100%)',
      },
    },
  },
  plugins: [],
}
