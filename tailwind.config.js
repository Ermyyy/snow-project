{import('tailwindcss').Config}
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Caveat"', "cursive"],
        ui: ['"Nunito"', "ui-sans-serif", "system-ui"],
      },
      colors: {
        santa: { 50:"#fff1f2", 100:"#ffe4e6", 400:"#fb7185", 600:"#e11d48" },
        pine: { 50:"#ecfdf5", 100:"#d1fae5", 600:"#059669", 800:"#065f46" },
        gold: { 200:"#fde68a", 400:"#fbbf24", 600:"#d97706" },
        cream: "#fffaf0",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(15, 23, 42, 0.10)",
      },
    },
  },
  plugins: [],
};
