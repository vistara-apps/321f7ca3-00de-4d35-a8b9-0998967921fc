/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(230, 70%, 50%)',
        accent: 'hsl(10, 90%, 60%)',
        bg: 'hsl(220, 30%, 98%)',
        surface: 'hsl(220, 30%, 100%)',
        text: 'hsl(220, 40%, 15%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 2px 6px hsla(220, 30%, 10%, 0.1)',
      },
    },
  },
  plugins: [],
}
