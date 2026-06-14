/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F3",
        "warm-white": "#FFFFFF",
        charcoal: "#2C2C2C",
        "charcoal-light": "#4A4A4A",
        gold: "#C9A961",
        "gold-dark": "#B8944A",
        "gold-light": "#E5D4A6",
        text: "#3A3A3A",
        "text-light": "#6B6B6B",
        "text-muted": "#8E8E8E",
        border: "#E8E4DB",
        "border-dark": "#D4CFC3",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out",
        "fade-in": "fadeIn 0.6s ease-out",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
