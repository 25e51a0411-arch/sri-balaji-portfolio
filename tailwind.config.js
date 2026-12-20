const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: { paper: v("paper"), card: v("card"), ink: v("ink"), line: v("line"), burgundy: v("burg"), sky: v("sky"), mustard: v("mustard"), block: v("block"), blockhi: v("blockhi"), burgblock: v("burgblock"), mute: v("mute") },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"], display: ["Space Grotesk", "Inter", "sans-serif"], mono: ["DM Mono", "ui-monospace", "monospace"] },
    },
  },
  plugins: [],
};
