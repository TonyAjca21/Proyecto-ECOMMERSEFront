/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}" // Esto es clave para que Tailwind funcione con Vite
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

