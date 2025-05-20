/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}","./src/index.html",],
  important: true,
  theme: {
    extend: {
      backgroundImage: {
        'hero-bg': "url('/assets/images/bg.png')"
      },
      colors: {
        "border-grey": "#D9D9D9",
        "border-yellow": "#F3D935",
        "btn-cancel-bg": "#D9D9D9",
        "btn-cancel-border": "#959595",
        "btn-warning-bg": "#D00606",
        "btn-warning-text": "#FFFFFF",
        "btn-warning-border": "#8D0909",
        "btn-add-bg": "#2262CC",
        "btn-add-text": "#FFFFFF",
        "btn-add-border": "#0A2A7F",
        "bg-grey": "#EBEBEB",
        "bg-purple": "#604D97",
        "text-grey": "#ABA6A6",
        "text-red": "#C00002",
        "text-black": "#000000",
        "text-blue": "#3C79DD",
        "text-green": "#078F3B",
        "text-orange": "#E07007",
        "textbox-bg": "#FFFFFF",
        "textbox-border": "#D9D9D9",
        "add": "#DAF1B6",
        "delete":"#FFF2F2",
        "add-border": "#52692E",
        "delete-border": "#C30000",
        "delete-border": "#C30000",
      },
      fontFamily: {
        arial: ["Arial"],
        sansserif: ["sans-serif"],
      },
      fontSize: {
        "xxs-custom": ["10px", "1"],
        "xs-custom": ["12px", "1"],
        "s-custom": ["14px", "1"],
        "btn-setting": ["16px", "1"],
        "btn-up-down-circle": ["21px", "1"],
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
