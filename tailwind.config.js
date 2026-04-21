/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#000000",
                paper: "#ffffff",
                grey: {
                    50: "#f9f9f9",
                    100: "#f0f0f0",
                    200: "#d9d9d9",
                    300: "#b0b0b0",
                    400: "#888888",
                    500: "#555555",
                    600: "#333333",
                    700: "#1a1a1a",
                },
            },
            fontFamily: {
                mono: ['"IBM Plex Mono"', "monospace"],
                serif: ['"Source Serif 4"', "Georgia", "serif"],
            },
            fontSize: {
                base: ["1rem", { lineHeight: "1.6" }],
            },
        },
    },
    plugins: [],
}
