/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                azul: {
                    claro: "#A3C1F3",
                    escuro: "#0A2540",
                },
                vermelho: {
                    claro: "#F55757",
                    escuro: "#EF4444",
                },
                amarelo: "#FACC15",
                verde: "#22C55E",
                cinza: "#D9D9D9",
            },
            fontFamily: {
                poppins: ["Poppins", "sans-serif"],
                opensans: ["Open Sans", "sans-serif"],
            },
        },
    },
    plugins: [],
};
