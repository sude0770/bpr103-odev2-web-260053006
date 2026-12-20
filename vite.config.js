export default {
  base: "./",
  build: {
    outDir: "docs",
    assetsDir: "",
    rollupOptions: {
      input: ["index.html", "menu.html", "iletisim.html", "hakkimizda.html"],
    },
  },
};
