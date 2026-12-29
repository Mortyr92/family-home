import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/family-house-panel.ts"),
      formats: ["es"],
      fileName: () => "family-house-panel.js",
    },
    // The 3D part comes in files of its own. Their name changes with their content, so a browser never keeps an old one.
    rollupOptions: { output: { chunkFileNames: "family-house-[name]-[hash].js" } },
    outDir: resolve(import.meta.dirname, "../custom_components/family_house/panel"),
    emptyOutDir: true,
    sourcemap: false,
  },
});
