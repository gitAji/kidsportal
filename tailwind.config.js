/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Lessons and quizzes: rounded, friendly, and covers Tamil script.
        learn: ['"Baloo Thambi 2"', 'Nunito', 'sans-serif'],
      },
      // slate-400 is the app's "muted text" colour. The stock value is only
      // 2.6:1 on white; dark surfaces reset --muted-text in globals.css.
      textColor: {
        slate: { 400: "var(--muted-text, #64748b)" },
      },
      colors: {
        // Super admin greys: the values flip with its light/dark switch (globals.css).
        adm: Object.fromEntries(["100", "200", "300", "400", "500", "600", "700", "800", "900", "950", "strong"]
          .map((step) => [step, `rgb(var(--adm-${step}) / <alpha-value>)`])),
        background: "var(--background)",
        foreground: "var(--foreground)",
        "primary-blue": "var(--primary-blue)",
        "deep-ocean": "var(--deep-ocean)",
        // From the logo. Blue, red, amber and green are deep enough for text.
        wp: { ink: "#103070", blue: "#1d5bd0", red: "#c5301f", sun: "#f8b008", amber: "#8a5a00", green: "#1c7a3a" },
      },
    },
  },
  plugins: [],
};
