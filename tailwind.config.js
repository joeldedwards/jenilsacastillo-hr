/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          DEFAULT: "#d07258",
          dark: "#235c6b",
          gold: "#cea453",
          accent: "#FF3147",
        },
        brand: {
          bg: "#f1eade",
          dark: "#0B2239",
          secondary: "#13172B",
          ash: "#f9f9f9",
        },
        font: {
          primary: "#232323",
          secondary: "#333333",
          muted: "#555555",
        },
        border: {
          DEFAULT: "#D9D9D9",
        }
      },
      fontFamily: {
        sans: ["Figtree", "sans-serif"], 
      },
      transitionDuration: {
        '300': '300ms',
        '500': '500ms',
      }
    },
  },
  plugins: [],
}