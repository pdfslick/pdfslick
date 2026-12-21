# @pdfslick/react

## 5.0.1

### Major Changes

- Align React with Core and Solid at 5.0.1. Update `@pdfslick/react` from 4.x to `^5.0.1`. If you also install `@pdfslick/core` directly, update it to the same version to avoid loading two copies. Existing hook and component imports still work.

### Patch Changes

- Ship the matching PDF.js worker with the standalone UMD bundle. When self-hosting, serve the entire `dist/umd` directory so the viewer can load `pdfjs-dist/build/pdf.worker.min.mjs`.
- Keep the loaded viewer when thumbnail refs change and use the latest options when loading a new document.
- Include a TypeScript declaration for `@pdfslick/react/dist/pdf_viewer.css`.
- Updated dependencies
  - @pdfslick/core@5.0.1

## 4.0.4

### Patch Changes

- Update `@pdfslick/core` to include the fix for missing embedded PDF attachments in the React viewer.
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

- Version bump to keep `@pdfslick/react` in lockstep with `@pdfslick/core` 4.0.2 and raise its core dependency floor to `^4.0.2`, so this release's core fixes reach react consumers.
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pdfslick/core@4.0.2

## 4.0.1

### Patch Changes

- Release to pick up the `@pdfslick/core` fix that ships pdf.js's worker file next to the built bundles, and raise the `@pdfslick/core` dependency floor to `^4.0.1` so the fix reaches consumers whose lockfile has `@pdfslick/core@4.0.0` pinned. No public API change.
- Updated dependencies
  - @pdfslick/core@4.0.1

## 4.0.0

### Major Changes

- Update to pdfjs v6

### Patch Changes

- Remove the `react-use` runtime dependency. `useMeasure` and `useDebounce` are now implemented locally (`ResizeObserver` + `setTimeout`), eliminating the transitive `js-cookie` advisory (GHSA-qjx8-664m-686j) for consumers and dropping several transitive dependencies. No public API change.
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
