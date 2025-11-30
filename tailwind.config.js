/** @type {import('tailwindcss').Config} */
module.exports = {
  // darkMode: "class",
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        textPrimary: "var(--text-primary)",
        heading: "var(--heading)",

        accentPrimary: "var(--accent-primary)",
        accentSecondary: "var(--accent-secondary)",

        card: "var(--card-bg)",
        borderSoft: "var(--border-soft)",
      },
      fontFamily: {
        title: "var(--font-title)",
        body: "var(--font-body)",
      },
    },
  },
  plugins: [],
};
