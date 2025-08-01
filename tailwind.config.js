/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: "jit",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    {
      pattern: /^col-start-[\d]*$/,
      variants: ["sm", "md", "lg"],
    },
    {
      pattern: /^col-span-[\d]*$/,
      variants: ["sm", "md", "lg"],
    },
    {
      pattern: /^row-start-[\d]*$/,
      variants: ["sm", "md", "lg"],
    },
    {
      pattern: /^row-span-[\d]*$/,
      variants: ["sm", "md", "lg"],
    },
    {
      pattern: /^py-[\d]*$/,
      variants: ["sm", "md", "lg"],
    },
    {
      pattern: /^px-[\d]*$/,
      variants: ["sm", "md", "lg"],
    },
  ],
  corePlugins: {
    preflight: false,
  },
  purge: false,
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      height: {
        128: "32rem",
        144: "36rem",
        160: "50rem",
      },
      textShadow: {
        default: "0px 5px 9px rgba(37,16,10,0.17)",
      },
    },
    colors: {
      primary: {
        DEFAULT: "var(--primary)",
        subtle: "var(--primary-subtle)",
        "hover-dark": "var(--primary-hover-dark)",
        "hover-light": "var(--primary-hover-light)",
      },
      secondary: {
        DEFAULT: "var(--secondary)",
        subtle: "var(--secondary-subtle)",
        "hover-dark": "var(--secondary-hover-dark)",
        "hover-light": "var(--secondary-hover-light)",
      },
      tertiary: {
        DEFAULT: "var(--tertiary)",
        subtle: "var(--tertiary-subtle)",
        "hover-dark": "var(--tertiary-hover-dark)",
        "hover-light": "var(--tertiary-hover-light)",
      },
      "muddy-waters": "var(--muddy-waters)",
      content: "var(--content)",
      body: "var(--body)",
      "black-1": "var(--black-1)",
      "black-2": "var(--black-2)",
      white: "var(--white-1)",
      "white-1": "var(--white-1)",
      "white-2": "var(--white-2)",
      "grey-1": "var(--grey-1)",
      "grey-2": "var(--grey-2)",
      "orange-roughy": "var(--orange-roughy)",
      blue: "#0070f3",
      tussock: "var(--tussock)",
      "aths-special": "var(--aths-special)",
      "neutral-50": "#fafafa",
      "neutral-100": "#f5f5f5",
      "neutral-200": "#e5e5e5",
      "neutral-300": "#d4d4d4",
      "neutral-400": "#a3a3a3",
      "neutral-500": "#737373",
      "neutral-600": "#525252",
      "neutral-700": "#404040",
      "neutral-800": "#262626",
      "neutral-900": "#171717",
      "neutral-950": "#0a0a0a",
    },
    fontFamily: {
      sans: ["Inter", "sans-serif"],
      serif: ["serif"],
      safira: ["Safira March", "serif"],
      garamond: ["EB Garamond", "serif"],
      playfair: ["var(--font-playfair)", "serif"],
      seasons: ["The Seasons", "serif"],
      inter: ["var(--font-inter)", "san-serif"],
      button: ["var(--font-raleway)", "sans-serif"],
      raleway: ["var(--font-raleway)", "sans-serif"],
      body: ["var(--font-raleway)", "sans-serif"],
      header: ["Safira March", "serif"],
    },
  },
  plugins: ["prettier-plugin-tailwindcss"],
};
