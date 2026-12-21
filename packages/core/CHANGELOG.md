# @pdfslick/core

## 5.0.1

### Major Changes

- Align Core, React and Solid at 5.0.1. If you depend on Core 4.x, update your dependency to `@pdfslick/core@^5.0.1`. The public API, stylesheet path, and both JavaScript entry points are unchanged.

### Patch Changes

- Build Core with Vite 8. Both bundles include a separate worker matching PDF.js 6.5.438. When self-hosting, keep the `pdfjs-dist/build` directory next to the bundle.
- Include a declaration for `@pdfslick/core/dist/pdf_viewer.css` so TypeScript can check the stylesheet import.

## 4.0.4

### Patch Changes

- Upgrade PDF.js to 6.5.438 and pin `pdfjs-dist` to the same version as the bundled worker. A version mismatch prevents PDFs from loading.
- Restore access to embedded PDF attachments when PDF.js returns a Map or loads file contents separately. The viewer now lists these files and makes them available for download.

## 4.0.3

### Patch Changes

- Rebuild the packages with the updated, audited build toolchain, including PostCSS
  CLI 12 and the removal of an unused Rollup copy plugin. The public library API is
  unchanged.

## 4.0.2

### Patch Changes

- Stop the bundled pdf.js CSS from declaring `color-scheme: light dark` on `:root`. That declaration comes from pdf.js's viewer stylesheet — correct for the standalone viewer page, but this file ships to apps embedding PDFSlick as a component, where it landed on the host document and made every native control, form field and scrollbar follow the OS color preference instead of the host app's own scheme (and was hard to override, being on `:root` and usually injected after the app's styles). The declaration is now stripped as the CSS passes through the build pipeline; the rest of the `:root` viewer variables are untouched, and the viewer itself already sets its own `color-scheme`.
- Don't leak print containers from non-owning instances. Every PDFSlick instance listens for window's `beforeprint`, but only one can own a print job; instances that lost that race had already appended their print container to the document and never removed it, so apps with more than one live (or not-yet-unbound) instance accumulated one blank printed page per extra instance on every print. The print service is now created first and the container is only adopted once ownership is established, and discarded otherwise.
- Stop the active-page thumbnail's `scrollIntoView` from scrolling past the thumbnail container. When the thumbnail panel didn't overflow, the helper walked up the `offsetParent` chain into whatever scrollable ancestor embedded the viewer (e.g. a modal body), scrolling the host app's UI instead. `scrollIntoView` now accepts an optional `boundary` element at which the walk-up always stops, and `PDFThumbnailViewer` passes its own container, so the thumbnail panel scrolls itself and never reaches into the host page's DOM.

## 4.0.1

### Patch Changes

- Emit pdf.js's `pdf.worker.min.mjs` as a Rollup asset alongside both the `esm` and `umd` bundles. `GlobalWorkerOptions.workerSrc` is resolved relative to the built module's own URL, but the worker file was never written to `dist`, so that URL pointed at a file that did not exist and documents failed to load unless consumers set `workerSrc` themselves. No public API change.

## 4.0.0

### Major Changes

- Update to pdfjs v6

## 3.1.0

### Minor Changes

- Fix styles for dark mode, add props related to canvas resolution, add detail view render

## 3.0.0

### Major Changes

- Update to pdfjs v5

## 2.3.0

### Minor Changes

- Add find controller

## 2.2.0

### Minor Changes

- Fix printing, update tailwind v4 in demos

## 2.1.3

### Patch Changes

- Fix publishing issues

## 2.1.2

### Patch Changes

- Generate provenance on e ach npm package separately

## 2.1.1

### Patch Changes

- Generate NPM provenance statements

## 2.1.0

### Minor Changes

- Add all pdf.js doc params, track load onProgress, fix minor errors

## 2.0.1

### Patch Changes

- Deps and other minor updates

## 2.0.0

### Major Changes

- Use pdf.js 4.x version

## 1.5.2

### Patch Changes

- Upadte deps and types

## 1.5.1

### Patch Changes

- e02641b: Update deps, add dark mode example, remove use of eval in PDFs

## 1.5.0

### Minor Changes

- Add support for error handling

## 1.4.1

### Patch Changes

- Use exact version for pdfjs-dist

## 1.4.0

### Minor Changes

- Use local pdfjs worker

## 1.3.0

### Minor Changes

- Allow loading PDFs as ArrayBuffers

## 1.2.7

### Patch Changes

- Fix printing resolution

## 1.2.6

### Patch Changes

- Update dependencies

## 1.2.5

### Patch Changes

- Update dependencies

## 1.2.4

### Patch Changes

- Update dependencies

## 1.2.3

### Patch Changes

- Update dependencies and packages

## 1.2.2

### Patch Changes

- Update dependencies to latest versions

## 1.2.1

### Patch Changes

- Update packages versions

## 1.2.0

### Minor Changes

- Update pdf.js and other dependencies to their latest versions

## 1.1.5

### Patch Changes

- Add credits where credits due

## 1.1.4

### Patch Changes

- Update readme files and examples

## 1.1.3

### Patch Changes

- Add readme to npm packages

## 1.1.2

### Patch Changes

- Add files in packages

## 1.1.1

### Patch Changes

- Add readme to npm packages

## 1.1.0

### Minor Changes

- Publish packages

## 1.0.0

### Major Changes

- Initial publish
