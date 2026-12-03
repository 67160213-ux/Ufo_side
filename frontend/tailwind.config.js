/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Prompt"', '"Quicksand"', '"Nunito"', 'sans-serif'],
        display: ['"Quicksand"', '"Prompt"', 'sans-serif'],
      },
      colors: {
        cosmic: {
          indigo: '#1E1B4B',
          lavender: '#EDE9FE',
          mint: '#D1FAE5',
          coral: '#FFE4E6',
          cream: '#FFFFFF',
        },
      },
      boxShadow: {
        kawaii: '0 10px 30px -5px rgba(30, 27, 75, 0.08), 0 4px 12px -2px rgba(139, 92, 246, 0.06)',
        'kawaii-hover': '0 18px 36px -6px rgba(30, 27, 75, 0.13), 0 8px 18px -4px rgba(139, 92, 246, 0.12)',
        glow: '0 0 24px rgba(167, 139, 250, 0.45)',
      },
    },
  },
  plugins: [],
};
