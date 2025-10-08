module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#015c6f',
          50:  '#eaf8f9',
          100: '#cfeff1',
          200: '#9fe0dd',
          300: '#6fcfc8',
          400: '#3fb8b0',
          500: '#015c6f',
          600: '#014e60',
        },
        surface: {
          900: '#0b0b0b',
          800: '#111111',
          700: '#1a1a1a',
        },
        muted: '#9BA6A6',
      },
    },
  },
  plugins: [],
}
