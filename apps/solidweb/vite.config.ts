import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import solidPlugin from "@solidjs/vite-plugin";
import { pdfjsOutput } from "../../tooling/vite.demo.mts";

export default defineConfig({
  plugins: [tailwindcss(), solidPlugin()],
  server: {
    port: 3002,
  },
  build: {
    target: "esnext",
    rolldownOptions: { output: pdfjsOutput },
  },
});
