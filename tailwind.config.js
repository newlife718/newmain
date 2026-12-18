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
        chinese: ['"LXGW WenKai Mono TC"', "serif"],
        times: ['"Times New Roman"', "Times", "serif"],
        arial: ["Arial", "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#F5EFE6",
        mint: "#A8C7C0",
        teal: "#1C4B43",
        golden: "#DBA858",
        darkBlue: "#0A97B0",
        lightBlue: "#81BFDA",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
