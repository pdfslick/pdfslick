import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, esmExternalRequirePlugin } from "vite";
import { copyViewerCss } from "./copy-viewer-css.mjs";

export function library({
  name,
  entry,
  cssEntry,
  external,
  globals = {},
  umdAlias,
}) {
  return defineConfig(({ mode }) => {
    const umd = mode === "umd";
    const peers = Object.keys(globals);
    const format = umd ? "umd" : "esm";
    return {
      base: "./",
      publicDir: false,
      resolve: { alias: umd ? umdAlias : undefined },
      define: umd
        ? {
            "process.env.NODE_ENV": '"production"',
            // PDF.js uses this in its Node canvas factory, outside the browser path.
            "import.meta.url":
              "typeof document === 'undefined' ? __filename : document.currentScript?.src",
          }
        : {},
      build: {
        outDir: umd ? "dist/umd" : "dist",
        // Keep the initial build available to the demo apps during rebuilds.
        emptyOutDir: mode !== "development",
        target: "esnext",
        minify: umd,
        cssMinify: false,
        lib: {
          entry: umd ? entry : (cssEntry ?? entry),
          name,
          formats: [umd ? "umd" : "es"],
          fileName: () => (umd ? "index.js" : "esm/index.js"),
          cssFileName: "pdf_viewer",
        },
        rolldownOptions: {
          external: umd ? [] : [...peers, ...external],
          output: {
            globals,
            exports: "named",
            assetFileNames: ({ names }) =>
              names[0].endsWith(".css")
                ? "[name][extname]"
                : `${umd ? "" : "esm/"}pdfjs-dist/build/[name][extname]`,
          },
        },
      },
      plugins: [
        // The CommonJS store shim also needs to receive the React peer global.
        umd &&
          peers.length > 0 &&
          esmExternalRequirePlugin({ external: peers }),
        {
          name: "pdfslick-package-files",
          buildStart() {
            if (!umd && !cssEntry) {
              this.addWatchFile(resolve("../core/dist/pdf_viewer.css"));
            }
          },
          writeBundle() {
            execFileSync(
              process.execPath,
              [
                fileURLToPath(import.meta.resolve("typescript/bin/tsc")),
                "--emitDeclarationOnly",
                "--outDir",
                `dist/${format}`,
              ],
              { stdio: "inherit" },
            );
            if (umd) return;
            // TypeScript 6 checks side-effect imports of the published CSS.
            if (cssEntry)
              writeFileSync("dist/pdf_viewer.css.d.ts", "export {};\n");
            else copyViewerCss();
          },
        },
      ],
    };
  });
}
