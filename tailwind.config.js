/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F3EE',
        ink: '#171717',
        'muted-text': '#686868',
        accent: '#FF5A36',
        'border-warm': '#DEDDD7',
        'muted-bg': '#EAE8E1',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        editorial: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      opacity: {
        12: '0.12',
        65: '0.65',
        88: '0.88',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(23, 23, 23, 0.05)',
      },
    },
  },
  plugins: [],
};
