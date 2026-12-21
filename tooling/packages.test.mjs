import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";

const packages = new URL("../packages/", import.meta.url);
const core = createRequire(new URL("core/package.json", packages));
const react = createRequire(new URL("react/package.json", packages));
const worker = "pdfjs-dist/build/pdf.worker.min.mjs";

function read(path) {
  return readFileSync(new URL(path, packages), "utf8");
}

test("each bundle that initializes PDF.js ships the matching worker", () => {
  const source = readFileSync(core.resolve(worker), "utf8");
  for (const dir of ["core/dist/esm", "core/dist/umd", "react/dist/umd"]) {
    assert.ok(read(`${dir}/index.js`).includes(worker), dir);
    assert.ok(read(`${dir}/${worker}`) === source, dir);
  }
  assert.match(
    read("react/dist/esm/index.js"),
    /export \* from ["']@pdfslick\/core["']/,
  );
});

test("viewer CSS is self-contained and leaves the host color scheme alone", () => {
  const css = read("core/dist/pdf_viewer.css");
  assert.match(css, /\.pdfViewer\b/);
  assert.match(css, /\.pdfSlick\s*\{[^}]*color-scheme:\s*light/);
  core("postcss")
    .parse(css)
    .walkRules(":root", (rule) => {
      rule.walkDecls("color-scheme", () => assert.fail("Global color scheme"));
    });
  assert.doesNotMatch(css, /url\(["']?(?:\.\/)?images\//);
  for (const name of ["core", "react", "solid"]) {
    assert.ok(read(`${name}/dist/pdf_viewer.css`) === css, name);
    assert.ok(read(`${name}/dist/pdf_viewer.css.d.ts`), name);
  }
});

for (const [name, global] of [
  ["core", "PDFSlickCore"],
  ["react", "PDFSlickReact"],
]) {
  test(`${global} loads as a browser script without CommonJS`, () => {
    // Only supply the browser globals used at module initialization.
    const browser = {
      URL,
      navigator: { userAgent: "", platform: "" },
      document: {
        currentScript: {
          tagName: "SCRIPT",
          src: "https://example.test/umd/index.js",
        },
        documentElement: { style: {} },
        createElement: () => ({ style: {} }),
      },
      DOMMatrix: class {},
      requestAnimationFrame() {},
    };
    browser.window = browser;
    if (name === "react") {
      browser.React = react("react");
      browser.ReactDOM = react("react-dom");
      browser.jsxRuntime = react("react/jsx-runtime");
    }
    runInNewContext(read(`${name}/dist/umd/index.js`), browser);
    assert.equal(typeof browser[global].PDFSlick, "function");
    assert.equal(typeof browser[global].create, "function");
    if (name === "react")
      assert.equal(typeof browser[global].usePDFSlick, "function");
  });
}
