import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10212b",
        mist: "#f4f1ea",
        sand: "#d7b98f",
        lagoon: "#2d8699",
        forest: "#305546",
        coral: "#ea7b58",
        gold: "#e7c66a",
      },
      boxShadow: {
        card: "0 24px 60px rgba(16, 33, 43, 0.12)",
      },
      fontFamily: {
        sans: ["Sora", "Avenir Next", "Segoe UI", "sans-serif"],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(16, 33, 43, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 33, 43, 0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;

