module.exports = {
  content: [__dirname + "/index.html", __dirname + "/js/*.js"],
  theme: {
    screens: { xs: "420px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    extend: {
      colors: { obsidian: "#111317", parch: "#F4EFE6", gold: "#C59B27", blood: "#8A2B2B", fjord: "#2B4C59", fjordl: "#3F7A8C", ink: "#2a2118" },
      fontFamily: { display: ["Cinzel", "Georgia", "serif"], serif: ["Cormorant Garamond", "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"], rune: ["Noto Sans Runic", "Segoe UI Historic", "serif"], mono: ["ui-monospace", "Menlo", "monospace"] }
    }
  }
};
