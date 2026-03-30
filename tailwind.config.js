/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Light theme
        background: {
          light: '#F2EDE4',
          dark:  '#1A1A1A',
        },
        surface: {
          light: '#E8E2D9',
          dark:  '#2A2A2A',
        },
        primary: {
          DEFAULT: '#141414',
          light:   '#141414',
          dark:    '#F2EDE4',
        },
        text: {
          primary: {
            light: '#141414',
            dark:  '#F2EDE4',
          },
          secondary: {
            light: '#6E6A7C',
            dark:  '#A09DAB',
          },
          inverse: '#F2EDE4',
        },
        circle: {
          light: '#DDD8CF',
          dark:  '#2F2F2F',
        },
      },
      fontFamily: {
        serif:       ['PlayfairDisplay-Regular'],
        'serif-bold':['PlayfairDisplay-Bold'],
        sans:        ['Inter-Regular'],
        'sans-medium':['Inter-Medium'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
    },
  },
  plugins: [],
};
