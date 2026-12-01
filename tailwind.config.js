/** @type {import('tailwindcss').Config} */
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./topics.html", "./game.html", "./main.js"],
  future: {
    // Evita l'hover "appiccicoso" sui dispositivi touch
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      screens: {
        // Smartphone in orizzontale (poca altezza)
        land: { raw: "(orientation: landscape) and (max-height: 540px)" },
        // Schermi bassi (es. laptop 1366x768 o finestre ridotte)
        short: { raw: "(max-height: 760px)" },
        // Telefoni molto bassi (es. iPhone SE 1ª gen.)
        // Schermi abbastanza alti per la griglia di risposte 2x2
        tall: { raw: "(min-height: 820px)" },
        tiny: { raw: "(max-height: 600px) and (orientation: portrait)" },
      },
      fontFamily: {
        sans: ['"JetBrains"', ...defaultTheme.fontFamily.mono],
        serif: ['"Mondwest"', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        transparent: "transparent",
        black: "#000000",
        midgray: "#A4B0BC",
        darkgray: "#525E6C",
        white: "#ffffff",
        red: "#E83B3B",
        darkred: "#AE2334",
        green: "#9CC242",
        darkgreen: "#599323",
        cyan: "#9FD8E9",
        blue: "#60A0DA",
        darkblue: "#4183BE",
      },
    },
  },
  plugins: [],
};
