import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#14111f", panel: "#221d33", marquee: "#ffb627", mist: "#b8b2cc" } } },
  plugins: [],
} satisfies Config;
