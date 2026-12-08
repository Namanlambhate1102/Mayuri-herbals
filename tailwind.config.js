/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutral / cream ramp
        cream: {
          50: '#FDFBF6',
          100: '#FAF6EC',
          200: '#F3ECDA',
          300: '#E7DCC0',
        },
        // Primary forest green
        moss: {
          50: '#F2F7F1',
          100: '#E0ECDD',
          200: '#C2D9BC',
          300: '#98BE92',
          400: '#699D64',
          500: '#487F45',
          600: '#376535',
          700: '#2D512C',
          800: '#264025',
          900: '#1E351F',
          950: '#0F1E10',
        },
        // Accent clay / terracotta
        clay: {
          100: '#F9EFE6',
          200: '#F0D9C2',
          300: '#E2B98F',
          400: '#D29A64',
          500: '#C07E43',
          600: '#A66532',
          700: '#884F2A',
          800: '#6E4125',
          900: '#5B3721',
        },
        // Semantic
        success: { light: '#DCEFD8', DEFAULT: '#3E7C36', dark: '#2A5A26' },
        warning: { light: '#FBEFD4', DEFAULT: '#B98A1C', dark: '#8A6711' },
        error: { light: '#FBE1DC', DEFAULT: '#B4462F', dark: '#8A3220' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Marcellus"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'grow-line': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.2s ease both',
        'grow-line': 'grow-line 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
