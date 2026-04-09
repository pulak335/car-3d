/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#d4af37",
        metallic: "#c0c0c0",
      },
      fontFamily: {
        syncopate: ["Syncopate", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        'widest-xl': '0.5em',
        'widest-xxl': '1em',
      }
    },
  },
  plugins: [],
};
