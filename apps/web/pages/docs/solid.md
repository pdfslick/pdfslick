---
title: Getting started with SolidJS
description: PDFSlick for SolidJS.
---

Starting with 5.0.1, `@pdfslick/solid` requires `solid-js@^2.0.3` and `@solidjs/web@^2.0.0`. If your app uses Solid 1, install `@pdfslick/solid@4`.

```shell
npm install @pdfslick/solid@5 solid-js@^2.0.3 @solidjs/web@2
# yarn add @pdfslick/solid@5 solid-js@^2.0.3 @solidjs/web@2
# pnpm add @pdfslick/solid@5 solid-js@^2.0.3 @solidjs/web@2
```

For TypeScript, set `jsxImportSource` to `@solidjs/web` in your `tsconfig.json`.

When upgrading from v4, pass the `pdfSlick` accessor from `usePDFSlick()` to both `PDFSlickViewer` and `PDFSlickThumbnails` as `pdfSlick={pdfSlick}`.

```tsx
import { usePDFSlick } from "@pdfslick/solid";
import "@pdfslick/solid/dist/pdf_viewer.css";

export default function PDFViewerApp(props: { pdfFilePath: string }) {
  const {
    viewerRef,
    pdfSlick,
    pdfSlickStore: store,
    PDFSlickViewer,
  } = usePDFSlick(props.pdfFilePath);

  return (
    <div class="pdfSlick">
      <p>Page {store.pageNumber} of {store.numPages}</p>
      <div style={{ position: "relative", height: "80vh" }}>
        <PDFSlickViewer store={store} viewerRef={viewerRef} pdfSlick={pdfSlick} />
      </div>
    </div>
  );
}
```

`viewerRef` connects the viewer to its container. The reactive `pdfSlickStore` provides the current page number, page count, and zoom level for custom controls.

Import the viewer stylesheet once in your app, as shown above.

You can take a look at [the code for this example](https://github.com/pdfslick/pdfslick/tree/main/apps/solidweb/src/examples/PDFViewerApp) in the repo, and [the React examples](https://github.com/pdfslick/pdfslick/tree/main/apps/web/examples) which may also be helpful.
