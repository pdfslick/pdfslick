import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";

const web = new URL("../apps/web/", import.meta.url);

test("every Markdown page exports with its docs layout and navigation", () => {
  const pages = readdirSync(new URL("pages/docs/", web)).filter((name) =>
    name.endsWith(".md"),
  );
  assert.ok(pages.includes("index.md"));
  for (const page of pages) {
    const route = page === "index.md" ? "docs" : `docs/${page.slice(0, -3)}`;
    const html = readFileSync(new URL(`out/${route}.html`, web), "utf8");
    // A missing getStaticProps still exports the Markdown body without the layout.
    assert.match(html, /<title\b[^>]*>[^<]+<\/title>/, route);
    assert.match(html, /<article\b[^>]*>.*?<h1\b/s, route);
    const navigation = html.match(/<nav\b[^>]*>.*?<\/nav>/gs) ?? [];
    assert.ok(
      navigation.some((nav) => nav.includes('href="/docs/react"')),
      route,
    );
  }
});

test("the static site ships the matching PDF.js worker", () => {
  const media = new URL("out/_next/static/media/", web);
  const worker = readdirSync(media).find((file) =>
    /^pdf\.worker\.min\..+\.mjs$/.test(file),
  );
  assert.ok(worker, "Missing PDF.js worker in the Next.js export");
  const core = createRequire(
    new URL("../packages/core/package.json", import.meta.url),
  );
  const source = readFileSync(
    core.resolve("pdfjs-dist/build/pdf.worker.min.mjs"),
  );
  assert.ok(source.equals(readFileSync(new URL(worker, media))));
});
