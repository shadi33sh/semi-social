/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        custom: ['HarmoniaSansProCyr', 'sans-serif'],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        black: '#06141b',
        dark: '#11212d',
        white: '#a0a0a0',
        gray : '#9ba8ab',
        blackGray : '#253745',
        blue : '#4a5c6a',
        // pink : '#be185d',
        // rose : '#be123c'
      }
    }
  },  
  plugins: [
    function({ addBase }) {
      addBase({
        'h1': { fontSize: '73px', fontWeight: 'bolder' },
        'p': { fontSize: '12px', fontWeight :'500'},
        'h2': { fontSize: '24px',fontWeight :'bold'},
        'h3': { fontSize: '22px', fontWeight : 'bold'},
        'h4': { fontSize: '16px', fontWeight : 'Regular'},
        'h5': { fontSize: '9px', fontWeight : 'bold'},
        'h6': { fontSize: '10px', color : '#4a5c6a',fontWeight : 'medium'},
      })
    }
  ]
};
