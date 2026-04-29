import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pastelPink: "#F6C1CC",
        softPurple: "#C6A4FF",
        neonGreen: "#CFFF4D",
        cream: "#FBF6EE"
      },
      boxShadow: {
        sticker: "0 14px 30px rgba(0,0,0,0.10)",
        lift: "0 18px 50px rgba(0,0,0,0.12)"
      }
    }
  },
  plugins: []
};

export default config;

