import { copyFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const stylesheet = resolve("dist/pdf_viewer.css");
const source = resolve("../core/dist/pdf_viewer.css");
if (source !== stylesheet) {
  copyFileSync(source, stylesheet);
}

// TypeScript 6 checks side-effect imports even without a bundler's CSS types.
writeFileSync(`${stylesheet}.d.ts`, "export {};\n");
