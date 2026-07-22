import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B4B43",
        petal: "#E85D75",
        ochre: "#E8A33D",
        paper: "#FBF6EF",
        charcoal: "#26302C",
        sage: "#CFE0D3",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        pad: "2.5rem 2.5rem 0.5rem 0.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
