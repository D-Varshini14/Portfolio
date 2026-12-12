/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#07080C',
          900: '#0D1017',
          850: '#131821',
          800: '#1A2130',
          700: '#2A3346',
        },
        ivory: {
          50: '#F5F3EE',
          100: '#E8E6DF',
          200: '#C9C6BC',
          300: '#9A9AA6',
          500: '#6B7080',
          700: '#454A58',
        },
        signal: {
          DEFAULT: '#5EEAD4',
          dim: '#2DD4BF',
          deep: '#0F766E',
        },
        amber: {
          DEFAULT: '#E4C48A',
        },
        violet: {
          electric: '#5EEAD4',
          soft: '#99F6E4',
          deep: '#0F766E',
        },
        cobalt: {
          ice: '#7DD3FC',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '-0.02em',
        widestMono: '0.14em',
      },
      boxShadow: {
        glow: '0 0 80px -20px rgba(94, 234, 212, 0.35)',
      },
    },
  },
  plugins: [],
};
