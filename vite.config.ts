import { copyFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project site: https://h4nsln3r.github.io/Portfolio/
const pagesBase = "/Portfolio/";

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: "github-pages-spa",
      apply: "build",
      closeBundle() {
        const dist = resolve(__dirname, "dist");
        copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"));
        writeFileSync(resolve(dist, ".nojekyll"), "");
      },
    },
  ],
  base: command === "build" ? pagesBase : "/",
  server: {
    host: true,
  },
}));
