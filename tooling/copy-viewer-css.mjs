import { copyFileSync } from "node:fs";
import { resolve } from "node:path";

export function copyViewerCss() {
  for (const file of ["pdf_viewer.css", "pdf_viewer.css.d.ts"]) {
    copyFileSync(resolve("../core/dist", file), resolve("dist", file));
  }
}

if (import.meta.main) copyViewerCss();
