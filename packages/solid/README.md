<br><br>

![readme-header](https://pdfslick.dev/pdfslick_logo.svg)

<br><br>

<div align="center">
View and Interact with PDF documents in SolidJS apps
<br><br>

[Getting Started](https://pdfslick.dev/docs) | [Examples](https://pdfslick.dev/examples)

<br><br>

</div>

---

<br>

PDFSlick for Solid is a library that enables viewing of and interaction with PDF documents in SolidJS apps.
It's build on top of Mozilla's [PDF.js](https://github.com/mozilla/pdf.js), and utilises [Zustand](https://github.com/pmndrs/zustand) to provide a reactive store for the loaded documents.

## Getting started with PDFSlick for SolidJS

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

<br>

[More on using PDFSlick with Solid](https://pdfslick.dev/docs/solid) | [Checkout the SolidJS Examples](./apps/solidweb/src/examples)

## Author

PDFSlick was conceived and developed, and is currently maintained by [Vancho Stojkov](https://github.com/van100j), who embarked on this project with the vision of simplifying PDF integration for modern web frameworks, leveraging the power of PDF.js while providing a developer-friendly API.

## Thanks

- [Vane Kosturanov](https://kosturanov.com/portfolio/logo-branding-design) for designing the logo
- [VS Code Icons](https://github.com/microsoft/vscode-codicons) for the icons used throughout the examples
