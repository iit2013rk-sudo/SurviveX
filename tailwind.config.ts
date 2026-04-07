import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#06080f",
        steel: "#131825",
        ember: "#ff3d3d",
        frost: "#d5d9e5"
      },
      boxShadow: {
        pulse: "0 0 20px rgba(255,61,61,0.3)"
      }
    }
  },
  plugins: []
};

export default config;
