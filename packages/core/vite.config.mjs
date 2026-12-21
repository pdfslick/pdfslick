import { library } from "../../tooling/vite.library.mjs";

export default library({
  name: "PDFSlickCore",
  entry: "index.ts",
  cssEntry: "entry.js",
  external: ["pdfjs-dist", "pdfjs-dist/web/pdf_viewer.mjs", "zustand/vanilla"],
});
