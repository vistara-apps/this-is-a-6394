/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-bg': 'hsl(0 0% 98%)',
        'custom-text': 'hsl(222.2 47.4% 11.2%)',
        'custom-muted': 'hsl(220 8.9% 46.5%)',
        'custom-accent': 'hsl(208.8 93.2% 40.6%)',
        'custom-primary': 'hsl(222.2 47.4% 11.2%)',
        'custom-surface': 'hsl(210 40% 96.1%)',
      },
      borderRadius: {
        'custom-lg': '12px',
        'custom-md': '8px',
        'custom-sm': '4px',
      },
      spacing: {
        'custom-xl': '24px',
        'custom-lg': '16px',
        'custom-md': '8px',
        'custom-sm': '4px',
      },
      boxShadow: {
        'custom-sm': '0 2px 4px hsla(0, 0%, 0%, 0.05)',
        'custom-card': '0 4px 6px hsla(0, 0%, 0%, 0.1)',
      },
    },
  },
  plugins: [],
}