import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/family-house-panel.ts"),
      formats: ["es"],
      fileName: () => "family-house-panel.js",
    },
    outDir: resolve(import.meta.dirname, "../custom_components/family_house/panel"),
    emptyOutDir: true,
    sourcemap: false,
  },
});
