/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14201A",
        moss: { 50: "#EEF4F0", 100: "#D8E6DD", 600: "#2F6B4A", 700: "#245539", 900: "#14301F" },
        saffron: { 400: "#F2B33D", 500: "#E8A317", 600: "#C98A0B" },
        mist: "#F3F6F4",
      },
      fontFamily: { sans: ["var(--font-main)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
