/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#EEF2F6',
        card: '#FFFFFF',
        primary: '#3B82F6',
        secondary: '#64748B',
        accent: '#10B981',
      },
    },
  },
  plugins: [],
}
