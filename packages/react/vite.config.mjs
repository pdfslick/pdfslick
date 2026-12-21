import { resolve } from "node:path";
import { library } from "../../tooling/vite.library.mjs";

export default library({
  name: "PDFSlickReact",
  entry: "index.tsx",
  external: ["@pdfslick/core", /^zustand(\/|$)/],
  globals: {
    react: "React",
    "react-dom": "ReactDOM",
    "react/jsx-runtime": "jsxRuntime",
  },
  // Compile Core's worker import here so the standalone bundle ships its own worker.
  umdAlias: {
    "@pdfslick/core": resolve(import.meta.dirname, "../core/index.ts"),
  },
});
