/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C84B31',
        secondary: '#2D4263',
        accent: '#D97638',
        background: '#FFF8F0',
        surface: '#FFECD1',
        text: '#2A2A2A',
        muted: '#6B5D52',
        border: '#E8D5C4',
      },
      fontFamily: {
        heading: ['Crimson Pro', 'serif'],
        body: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Crimson Pro', 'serif'],
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'md': '0 4px 12px rgba(217, 118, 56, 0.25)',
        'lg': '0 10px 24px rgba(200, 75, 49, 0.15)',
        'xl': '0 20px 40px rgba(200, 75, 49, 0.15)',
        '2xl': '0 25px 50px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
}
