/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#111111',
        card: '#191919',
        gold: {
          DEFAULT: '#F5C400',
          muted: '#B89A55',
          highlight: '#FFE082',
        },
        ink: {
          primary: '#F5F5F5',
          secondary: '#A0A0A0',
        },
        hairline: '#303030',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
