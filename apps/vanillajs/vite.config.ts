import { defineConfig } from "vite";
import { pdfjsOutput } from "../../tooling/vite.demo.mts";

export default defineConfig({
  build: {
    rolldownOptions: { output: pdfjsOutput },
  },
});
