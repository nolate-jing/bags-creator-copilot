import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14213d",
        paper: "#f8fafc",
        mint: "#2fbf9f",
        coral: "#ff7a59",
        lemon: "#f6c85f"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(20, 33, 61, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
