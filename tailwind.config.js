/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Provided color palette for this assignment
        periwinkle: '#C9DDFF',
        plum: '#ECB0E1',
        blush: '#DE6C83',
        thistle: '#C1AAC0',
        mint: '#2CF6B3',
      },
    },
  },
  plugins: [],
}
