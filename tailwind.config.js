/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        montserrat: ["Montserrat", "sans-serif"]
      },
      colors: {
        eco: {
          50: "#f0fdf4",
          500: "#22c55e",
          900: "#166534"
        }
      }
    }
  },
  plugins: []
};
