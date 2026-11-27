import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#fafaf7",
        ink: "#1d1d1f",
        rust: "#b4532a",
        line: "#e6e4dd",
      },
    },
  },
  plugins: [],
};

export default config;
