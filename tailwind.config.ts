import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
      },
      colors: {
        'cam-dark': '#0a0a0a',
        'cam-gray': '#1a1a1a',
        'cam-border': '#2a2a2a',
        'cam-accent': '#ff4444',
        'cam-text': '#ffffff',
        'cam-text-dim': '#999999',
      },
    },
  },
  plugins: [],
};
export default config;
