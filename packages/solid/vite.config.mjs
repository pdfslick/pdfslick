import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";
import { packageFiles } from "../../tooling/vite.library.mjs";

export default defineConfig(({ mode }) => ({
  plugins: [solid(), packageFiles()],
  build: {
    emptyOutDir: mode !== "development",
    target: "esnext",
    minify: false,
    sourcemap: true,
    lib: {
      entry: "index.tsx",
      formats: ["es", "cjs"],
      fileName: (format) => `${format === "es" ? "esm" : format}/index.js`,
    },
    rolldownOptions: {
      external: [
        "@pdfslick/core",
        "@solid-primitives/resize-observer",
        "@solidjs/web",
        "solid-js",
      ],
    },
  },
}));
