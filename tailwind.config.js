/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./src/**/*.html",
  ],
  darkMode: ["class"], // toggled by adding 'dark' to <html>
  theme: {
    extend: {
      colors: {
        openfit: {
          teal: {
            50: '#E0F2F1',
            100: '#B2DFDB',
            200: '#80CBC4',
            300: '#4DB6AC',
            400: '#26A69A',
            500: '#009688',
            600: '#00897B',
            700: '#00796B',
            800: '#00695C',
            900: '#004D40',
          },
          navy: {
            50: '#ECEFF1',
            100: '#CFD8DC',
            200: '#B0BEC5',
            300: '#90A4AE',
            400: '#78909C',
            500: '#607D8B',
            600: '#546E7A',
            700: '#455A64',
            800: '#37474F',
            900: '#263238',
          },
          blue: '#3B9BFF',
          magenta: '#E91E8C',
          purple: '#9C27B0',
          orange: '#FF9800',
          butter: '#FFD966',
        },
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        "surface-2": "rgb(var(--c-surface2) / <alpha-value>)",
        border: "rgb(var(--c-border) / <alpha-value>)",
        text: "rgb(var(--c-text) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        link: "rgb(var(--c-link) / <alpha-value>)",
      },
      borderRadius: {
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "26px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        md: "0 10px 30px rgba(0,0,0,0.08)",
        lg: "0 18px 60px rgba(0,0,0,0.12)",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "Apple Color Emoji",
          "Segoe UI Emoji",
        ],
      },
      letterSpacing: {
        tightish: "-0.01em",
        tighterish: "-0.03em",
      },
      maxWidth: {
        prose: "62ch",
      },
    },
  },
  plugins: [],
};
