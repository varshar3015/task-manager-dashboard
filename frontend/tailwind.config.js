/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'task-bg': '#1a1a1a',
        'task-sidebar': '#2d2d2d',
        'task-card': '#333333',
        'task-border': '#404040',
        'task-accent': '#0078d4',
        'task-success': '#00c851',
        'task-warning': '#ff8800',
        'task-error': '#ff4444',
      },
      fontFamily: {
        'mono': ['Consolas', 'Monaco', 'monospace'],
      }
    },
  },
  plugins: [],
}