/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 项目主题色
        evergreen: '#273c2c',
        'dim-grey': '#626868',
        'rosy-granite': '#939196',
        thistle: '#d3c1d2',
        'lavender-veil': '#ffe2fe',
      },
    },
  },
  plugins: [],
}
