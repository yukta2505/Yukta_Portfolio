/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: '#7f77dd',
        'accent-dim': '#534AB7',
        'accent-dark': '#26215C',
        surface: '#111111',
        card: '#181818',
        'border-col': '#2a2a2a',
      },
      fontFamily: {
        sans: ['Inter', 'Calibri', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
