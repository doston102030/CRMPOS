/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeIn: { from: { opacity: 0, transform: "translateY(4px) scale(0.98)" }, to: { opacity: 1, transform: "translateY(0) scale(1)" } },
      },
    },
  },
  plugins: [],
};
