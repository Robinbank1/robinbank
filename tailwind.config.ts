import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0b0a",
        paper: "#f5f4ee",
        lime: "#c8ff3d",
        line: "#d7d8d1"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(10,11,10,.08)"
      }
    }
  },
  plugins: []
};
export default config;
