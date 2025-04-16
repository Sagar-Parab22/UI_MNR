/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        "border-grey": "#B9B7B7",
        "btn-cancel-bg": "#D9D9D9",
        "btn-cancel-border": "#B9B7B7",
        "btn-add-bg": "#2262CC",
        "btn-add-text": "#FFFFFF",
        "btn-add-border": "#0A2A7F",
        "bg-grey": "#EBEBEB",
        "text-black": "#000000",
        "text-blue": "#3C79DD",
        "text-green": "#078F3B",
        "textbox-bg": "#FFFFFF",
        "textbox-border": "#D9D9D9",
      },
      fontFamily: {
        arial: ["Arial"],
        sansserif: ["sans-serif"],
      },
      fontSize: {
        "xs-custom": ["12px", "1"],
        "s-custom": ["14px", "1"],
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
