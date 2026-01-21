/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // Esto cubre TODOS los archivos en src (pages, components, etc.)
  ],
  theme: {
    extend: {
      colors: {
        'adr-green': '#ABC80E',   // RGB approx 171, 200, 14
        'adr-black': '#000000',
        'adr-gray': '#808080',
        'adr-white': '#FFFFFF',
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],  // Montserrat como principal
      },
    },
  },
  plugins: [],
}