import { defineConfig } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const productionBase = "/Juby/owlbear-teste/dist/";

export default defineConfig({
  base: "./",
  server: {
    port: 5173,
    strictPort: true,
    cors: { origin: "https://www.owlbear.rodeo" }
  },
  plugins: [{
    name: "manifest-pages",
    apply: "build",
    closeBundle() {
      const manifest = JSON.parse(readFileSync("public/manifest.json", "utf8"));
      manifest.action.icon = productionBase + "icon.svg";
      manifest.action.popover = productionBase;
      writeFileSync(resolve("dist/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
    }
  }]
});
