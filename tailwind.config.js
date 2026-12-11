/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#030303',
        charcoal: '#141414',
        paper: '#FFFFFF',
        stone: '#EFEEEB',
        cream: '#F2EBDE',
        gold: {
          DEFAULT: '#C99A00',
          bright: '#F5C400',
          muted: '#9D7B2F',
          highlight: '#FFE082',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
