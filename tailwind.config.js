// frontend/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            fontFamily: { mono: ["JetBrains Mono", "monospace"] },
        },
    },
    plugins: [],
};