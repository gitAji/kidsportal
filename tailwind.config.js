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
        background: "var(--background)",
        foreground: "var(--foreground)",
        "primary-blue": "var(--primary-blue)",
        "deep-ocean": "var(--deep-ocean)",
      },
    },
  },
  plugins: [],
};
