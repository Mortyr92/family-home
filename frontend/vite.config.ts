import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      // The page itself, and what is loaded on every page of Home Assistant.
      entry: { panel: resolve(import.meta.dirname, "src/family-home-panel.ts"), lock: resolve(import.meta.dirname, "src/lock.ts") },
      formats: ["es"],
      fileName: (_format, name) => `family-home-${name}.js`,
    },
    // The 3D part comes in files of its own. Their name changes with their content, so a browser never keeps an old one.
    rollupOptions: { output: { chunkFileNames: "family-home-[name]-[hash].js" } },
    outDir: resolve(import.meta.dirname, "../custom_components/family_home/panel"),
    emptyOutDir: true,
    sourcemap: false,
  },
});
