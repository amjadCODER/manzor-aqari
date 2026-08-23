import type { Config } from "tailwindcss";
const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}"
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    50: "#eef3f8",
                    100: "#d8e3ee",
                    200: "#b8cada",
                    300: "#8faabd",
                    400: "#66879f",
                    500: "#4a6b83",
                    600: "#38556b",
                    700: "#2d4457",
                    800: "#233747",
                    900: "#13273a",
                    950: "#0b1724"
                }
            },
            boxShadow: {
                soft: "0 12px 34px rgba(15, 23, 42, .08)"
            }
        }
    },
    plugins: []
};
export default config;
