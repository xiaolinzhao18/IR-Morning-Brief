/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#1a1a1a',
        muted: '#6b7280',
        rule: '#d1d5db',
        accent: '#0f4c81',
        'accent-light': '#e8f0f8',
        paper: '#fafaf8',
        tag: '#f3f4f6',
      },
    },
  },
  plugins: [],
}
