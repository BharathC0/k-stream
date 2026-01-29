import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                garden: {
                    bg: '#f4fbf9',      // Soft mint green background
                    primary: '#6d28d9', // Garden's signature purple
                    accent: '#ec4899',  // Pink for 'Launch App' style buttons
                    card: '#ffffff',    // White for glassmorphism cards
                },
            },
        },
    },
    plugins: [],
};
export default config;
