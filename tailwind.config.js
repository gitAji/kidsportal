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
