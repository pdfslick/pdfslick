# @pdfslick/solid

## 5.0.1

### Patch Changes

- Require `solid-js@^2.0.3` for `markRaw`, which keeps the PDF.js viewer instance out of reactive proxies. Upgrade `solid-js` if you use 2.0.0 through 2.0.2. The `@solidjs/web` peer range remains `^2.0.0`.
- Build with Vite 8 and the Solid compiler. Keep the ESM, CommonJS, JSX and declaration paths and include a declaration for `@pdfslick/solid/dist/pdf_viewer.css`.
- Updated dependencies
  - @pdfslick/core@5.0.1

## 5.0.0

### Major Changes

- Upgrade to Solid 2. Install `solid-js@2` and `@solidjs/web@2`. For TypeScript, set `jsxImportSource` to `@solidjs/web`. Solid 1 apps should stay on `@pdfslick/solid@4`.

  Both `PDFSlickViewer` and `PDFSlickThumbnails` now require the `pdfSlick` accessor returned by `usePDFSlick()`. Pass it as `pdfSlick={pdfSlick}`. The viewer preserves the original PDF.js instance and updates thumbnails when the viewer becomes available or the container changes size.

### Patch Changes

- Updated dependencies
  - @pdfslick/core@4.0.4

## 4.0.3

### Patch Changes

- Rebuild the packages with the updated, audited build toolchain, including PostCSS
  CLI 12 and the removal of an unused Rollup copy plugin. The public library API is
  unchanged.
- Updated dependencies
  - @pdfslick/core@4.0.3

## 4.0.2

### Patch Changes

- Stop a late-mounted thumbnails ref from reconstructing the PDFSlick instance. `usePDFSlick`'s effect auto-tracked the `thumbs` signal, so mounting the thumbnails panel after the document had loaded re-ran the whole effect: a second `PDFSlick` was constructed and `loadDocument()` called again with no cleanup of the first, producing two overlapping copies of every page, broken page tracking, and "offsetParent is not set" errors on navigation. `thumbs` is now read via `untrack`, matching the react hook's behavior of excluding it from the effect's dependencies.
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pdfslick/core@4.0.2

## 4.0.1

### Patch Changes

- Build a CommonJS bundle in addition to the ESM one. The package's `main` field points at `dist/cjs/index.js`, but only `dist/esm` was produced, so any CommonJS resolution — `require()`, older bundlers, SSR — failed to resolve the entry point. No public API change.
- Updated dependencies
  - @pdfslick/core@4.0.1

## 4.0.0

### Major Changes

- Update to pdfjs v6

### Patch Changes

- Updated dependencies
  - @pdfslick/core@4.0.0

## 3.1.0

### Minor Changes

- Fix styles for dark mode, add props related to canvas resolution, add detail view render

### Patch Changes

- Updated dependencies
  - @pdfslick/core@3.1.0

## 3.0.0

### Major Changes

- Update to pdfjs v5

### Patch Changes

- Updated dependencies
  - @pdfslick/core@3.0.0

## 2.3.0

### Minor Changes

- Add find controller

### Patch Changes

- Updated dependencies
  - @pdfslick/core@2.3.0

## 2.2.0

### Minor Changes

- Fix printing, update tailwind v4 in demos

### Patch Changes

- Updated dependencies
  - @pdfslick/core@2.2.0

## 2.1.3

### Patch Changes

- Fix publishing issues
- Updated dependencies
  - @pdfslick/core@2.1.3

## 2.1.2

### Patch Changes

- Generate provenance on e ach npm package separately
- Updated dependencies
  - @pdfslick/core@2.1.2

## 2.1.1

### Patch Changes

- Generate NPM provenance statements
- Updated dependencies
  - @pdfslick/core@2.1.1

## 2.1.0

### Minor Changes

- Add all pdf.js doc params, track load onProgress, fix minor errors

### Patch Changes

- Updated dependencies
  - @pdfslick/core@2.1.0

## 2.0.1

### Patch Changes

- Deps and other minor updates
- Updated dependencies
  - @pdfslick/core@2.0.1

## 2.0.0

### Major Changes

- Use pdf.js 4.x version

### Patch Changes

- Updated dependencies
  - @pdfslick/core@2.0.0

## 1.5.2

### Patch Changes

- Upadte deps and types
- Updated dependencies
  - @pdfslick/core@1.5.2

## 1.5.1

### Patch Changes

- e02641b: Update deps, add dark mode example, remove use of eval in PDFs
- Updated dependencies [e02641b]
  - @pdfslick/core@1.5.1

## 1.5.0

### Minor Changes

- Add support for error handling

### Patch Changes

- Updated dependencies
  - @pdfslick/core@1.5.0

## 1.4.1

### Patch Changes

- Use exact version for pdfjs-dist
- Updated dependencies
  - @pdfslick/core@1.4.1

## 1.4.0

### Minor Changes

- Use local pdfjs worker

### Patch Changes

- Updated dependencies
  - @pdfslick/core@1.4.0

## 1.3.0

### Minor Changes

- Allow loading PDFs as ArrayBuffers

### Patch Changes

- Updated dependencies
  - @pdfslick/core@1.3.0

## 1.2.7

### Patch Changes

- Fix printing resolution
- Updated dependencies
  - @pdfslick/core@1.2.7

## 1.2.6

### Patch Changes

- Update dependencies
- Updated dependencies
  - @pdfslick/core@1.2.6

## 1.2.5

### Patch Changes

- Update dependencies
- Updated dependencies
  - @pdfslick/core@1.2.5

## 1.2.4

### Patch Changes

- Update dependencies
- Updated dependencies
  - @pdfslick/core@1.2.4

## 1.2.3

### Patch Changes

- Update dependencies and packages
- Updated dependencies
  - @pdfslick/core@1.2.3

## 1.2.2

### Patch Changes

- Update dependencies to latest versions
- Updated dependencies
  - @pdfslick/core@1.2.2

## 1.2.1

### Patch Changes

- Update packages versions
- Updated dependencies
  - @pdfslick/core@1.2.1

## 1.2.0

### Minor Changes

- Update pdf.js and other dependencies to their latest versions

### Patch Changes

- Updated dependencies
  - @pdfslick/core@1.2.0

## 1.1.5

### Patch Changes

- Add credits where credits due
- Updated dependencies
  - @pdfslick/core@1.1.5

## 1.1.4

### Patch Changes

- Update readme files and examples
- Updated dependencies
  - @pdfslick/core@1.1.4

## 1.1.3

### Patch Changes

- Add readme to npm packages
- Updated dependencies
  - @pdfslick/core@1.1.3

## 1.1.2

### Patch Changes

- Add files in packages
- Updated dependencies
  - @pdfslick/core@1.1.2

## 1.1.1

### Patch Changes

- Add readme to npm packages
- Updated dependencies
  - @pdfslick/core@1.1.1

## 1.1.0

### Minor Changes

- Publish packages

### Patch Changes

- Updated dependencies
  - @pdfslick/core@1.1.0

## 1.0.0

### Major Changes

- Initial publish

### Patch Changes

- Updated dependencies
  - @pdfslick/core@1.0.0
