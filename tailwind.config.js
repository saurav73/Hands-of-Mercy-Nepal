/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#F7FAFF',
        cream: '#EAF2FF',
        ink: '#10233F',
        muted: '#52657D',
        faint: '#8296AE',
        line: '#D7E3F3',
        clay: '#2563EB',
        claydeep: '#1D4ED8',
      },
    },
  },
  plugins: [],
};
