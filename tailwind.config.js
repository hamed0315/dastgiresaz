/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      colors: {
        blush: {
          50: '#fdf5f5',
          100: '#fbe9ea',
          200: '#f7d3d6',
          300: '#efb0b7',
          400: '#e48894',
          500: '#d66a7a',
          600: '#bc5163',
        },
        cream: {
          50: '#fefcf7',
          100: '#fdf8ee',
          200: '#f8eed7',
          300: '#f0dcb5',
        },
        peach: {
          50: '#fdf4ef',
          100: '#fbe7dc',
          200: '#f6cfba',
          300: '#eeae8f',
          400: '#e68f6c',
        },
        sage: {
          50: '#f4f7f2',
          100: '#e7ede1',
          200: '#d1ddc6',
          300: '#b2c6a2',
          400: '#92ab7f',
          500: '#759063',
        },
        cocoa: {
          400: '#a08c7f',
          500: '#8a7163',
          600: '#6f584c',
          700: '#5a453c',
          800: '#40302a',
          900: '#2e211d',
        },
      },
      boxShadow: {
        soft: '0 2px 20px rgba(138, 113, 99, 0.08)',
        lifted: '0 12px 40px rgba(138, 113, 99, 0.14)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
