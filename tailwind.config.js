/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rosegold: {
          DEFAULT: '#B76E79',
          dark: '#994D58',
          light: '#E8B4B8'
        },
        rosacha: {
          DEFAULT: '#E8A7A1',
          dark: '#C9837C',
          light: '#F5D6D3',
          pale: '#FAF0EE'
        },
        lavanda: {
          DEFAULT: '#B8A1C9',
          dark: '#8F72A5',
          light: '#E2D7EC',
          pale: '#F3EEF8'
        },
        pessego: {
          DEFAULT: '#F4B9A7',
          dark: '#D69480',
          light: '#FCDFD7',
          pale: '#FFF5F2'
        },
        moss: {
          DEFAULT: '#4A353B',
          dark: '#362429',
          light: '#624A51'
        },
        wood: {
          DEFAULT: '#6E545B',
          dark: '#4A353B',
          light: '#8C6E76'
        },
        olive: {
          DEFAULT: '#B76E79',
          hover: '#994D58',
          light: '#D48C95'
        },
        sage: {
          DEFAULT: '#E8A7A1',
          light: '#F5D6D3',
          pale: '#FAF0EE'
        },
        sand: {
          DEFAULT: '#FDF8F5',
          dark: '#F7ECE8'
        },
        gold: {
          DEFAULT: '#B76E79',
          dark: '#994D58',
          light: '#F7D6D0'
        }
      },
      fontFamily: {
        script: ['"Rouge Script"', '"Petit Formal Script"', 'cursive'],
        serif: ['Cormorant Garamond', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
