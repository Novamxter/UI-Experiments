import scrollbarHide from "tailwind-scrollbar-hide";

export default {
  content: [
    "./index.html",
    "./src/**/*.{html,js}", 
  ],
  theme: {
    extend: {
      screens: {
        xxs: "398px",
        xs: "454px",
        s: "584px",
        sm: "612px",
        md: "734px",
        lg: "864px",
        xl: "900px",
      },
    },
  },
  plugins: [scrollbarHide],
};
