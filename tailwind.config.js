/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep chocolate brown - primary brand
        cocoa: {
          50: '#faf6f1',
          100: '#f2e9dd',
          200: '#e4d0b8',
          300: '#d0ac85',
          400: '#bb855c',
          500: '#a56b44',
          600: '#8a5538',
          700: '#6f412e',
          800: '#57301f',
          900: '#3d1f13',
          950: '#28130b',
        },
        // Warm cream - backgrounds
        cream: {
          50: '#fdfaf4',
          100: '#f9f2e6',
          200: '#f2e5cd',
          300: '#e8d3ab',
          400: '#dcbc85',
          500: '#d0a462',
        },
        // Rich pistachio green - secondary
        pistachio: {
          50: '#f6f9f0',
          100: '#ebf1dd',
          200: '#d7e3bd',
          300: '#bcce94',
          400: '#a1b96e',
          500: '#84a04f',
          600: '#68813d',
          700: '#526331',
          800: '#43502c',
          900: '#394327',
          950: '#1d2412',
        },
        // Champagne gold - accents
        gold: {
          100: '#f9f1e0',
          200: '#f0e0bf',
          300: '#e4c996',
          400: '#d9b271',
          500: '#cc9c52',
          600: '#b5813b',
          700: '#96662f',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Outfit"', 'system-ui', 'sans-serif'],
        arabic: ['"Noto Sans Arabic"', 'system-ui', 'sans-serif'],
        arabicDisplay: ['"Amiri"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      backgroundImage: {
        'hero-texture':
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(204,156,82,0.15), transparent), radial-gradient(ellipse 60% 50% at 80% 110%, rgba(132,160,79,0.10), transparent)",
      },
      keyframes: {
        'spin-slow': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 40s linear infinite',
        'float-y': 'float-y 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
