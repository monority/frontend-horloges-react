/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: '#000000',
        accent: '#dc2626',
        dark: '#0a0a0a',
        light: '#f5f5f5',
        gray: '#666666',
        success: '#22c55e',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
      },
    },
  },
  plugins: [],
};
