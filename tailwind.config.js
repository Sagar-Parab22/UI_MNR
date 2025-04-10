/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        "border-grey": "#D9D9D9",
        "border-icon": "#000000",
        "bg-grey": "#EBEBEB",
        "text-black": "#000000",
        "text-blue": "#3C79DD",
        "text-green": "#078F3B",
        "textbox-bg": "#FFFFFF",
        "textbox-border": "#D9D9D9",
      },
      fontFamily: {
        arial: ["Arial", "sans-serif"],
      },
      fontSize: {
        "xs-custom": ["12px", "1"],
        "s-custom": ["14px", "1"], // 100% line height
      },
      letterSpacing: {
        normal: "0",
      },
      fontWeight: {
        normal: "400",
        title: "700",
      },
    },
  },
  plugins: [],
};
