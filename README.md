<br><br>

![readme-header](https://pdfslick.dev/pdfslick_logo.svg)

<br><br>

<div align="center">
View and Interact with PDF documents in React, SolidJS, Svelte and JavaScript apps
<br><br>

[![Actions Status](https://github.com/pdfslick/pdfslick/actions/workflows/publish_site.yml/badge.svg)](https://github.com/pdfslick/pdfslick/actions)
[![GitHub release](https://img.shields.io/github/release/pdfslick/pdfslick.svg)](https://github.com/pdfslick/pdfslick/)
[![npm version](https://img.shields.io/npm/v/@pdfslick/core.svg)](https://www.npmjs.com/package/@pdfslick/core)
[![npm](https://img.shields.io/npm/dt/@pdfslick/core.svg)](https://www.npmjs.com/package/@pdfslick/core)

<!-- [![npm](https://img.shields.io/npm/dt/@pdfslick/react.svg)](https://www.npmjs.com/package/@pdfslick/react)
[![npm](https://img.shields.io/npm/dt/@pdfslick/solid.svg)](https://www.npmjs.com/package/@pdfslick/solid) -->

<br>

[Getting Started](https://pdfslick.dev/docs) | [Examples](https://pdfslick.dev/examples)
<br><br>

</div>

---

<br>

PDFSlick is a library that enables viewing of and interaction with PDF documents in React, SolidJS, Svelte and JavaScript apps.
It's build on top of Mozilla's [PDF.js](https://github.com/mozilla/pdf.js), and utilises [Zustand](https://github.com/pmndrs/zustand) to provide a reactive store for the loaded documents.

## PDFSlick for React

To get started with React run:

```shell
npm install @pdfslick/react
# yarn add @pdfslick/react
# pnpm add @pdfslick/react
```

You can start using PDFSlick with the `usePDFSlick()` hook, like with the following basic example:

```jsx
import { usePDFSlick } from "@pdfslick/react";
import PDFNavigation from "./yourcomponents/PDFNavigation";

//
// It is required to include PDFSlick's CSS styles once
// you can do it in your main `App.tsx` for example
//
import "@pdfslick/react/dist/pdf_viewer.css";

type PDFViewerComponentProps = {
  pdfFilePath: string,
};

const PDFViewerComponent = ({ pdfFilePath }: PDFViewerComponent) => {
  const { viewerRef, usePDFSlickStore, PDFSlickViewer } = usePDFSlick(
    pdfFilePath,
    {
      scaleValue: "page-fit",
    }
  );

  /*
   Access the store with `usePDFSlickStore()` hook — you can pass is
   as a prop to other components (like with `<PDFNavigation />` below)
   Toolbars, Sidebars, components which render thumbnails etc. 
   and use it as here to get and react on 
   PDF document's and viewer's properties and changes
   */
  const scale = usePDFSlickStore((s) => s.scale);
  const numPages = usePDFSlickStore((s) => s.numPages);
  const pageNumber = usePDFSlickStore((s) => s.pageNumber);

  return (
    <div className="absolute inset-0 pdfSlick">
      <div className="relative h-full">
        <PDFSlickViewer {...{ viewerRef, usePDFSlickStore }} />

        {/*
          Pass PDFSlick's store to your custom components
        */}
        <PDFNavigation {...{ usePDFSlickStore }} />

        {/*
          PDFSlick's store values automatically update
        */}
        <div className="absolute w-full top-0 left-0">
          <p>Current scale: {scale}</p>
          <p>Current page number: {pageNumber}</p>
          <p>Total number of pages: {numPages}</p>
        </div>
      </div>
    </div>
  );
};

export default PDFViewerComponent;
```

Provided with the PDF Document path and PDFSlick options object, the `usePDFSlick()` hook returns an object consisting (among the other things) of:

- `PDFSlickViewer` is the PDF Viewer component used for viewing the PDF document
- `viewerRef` is the `ref` callback that is provided as a prop to the `<PDFSlickViewer />` component
- `usePDFSlickStore` enables using PDFSlick store within your React components

<br>

[More on using PDFSlick with React](https://pdfslick.dev/docs/react) | [Checkout the React Examples](./apps/web/examples)

<br>

## PDFSlick for SolidJS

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

<br>

## PDFSlick for Svelte

To get started with PDFSlick for Svelte run:

```shell
npm install @pdfslick/core
# yarn add @pdfslick/core
# pnpm add @pdfslick/core
```

You can load a PDF document and subscribe to a portion of or the entire PDFSlick store's state, like in the following basic example:

```html
<script lang="ts">
  import type { PDFSlick } from '@pdfslick/core';
  import { onMount, onDestroy } from 'svelte';

  // ...

  /**
   * Reference to the PDF Viewer container
   */
  let container: HTMLDivElement;

  /**
   * Reference to the pdfSlick instance
   */
  let pdfSlick: PDFSlick;

  /**
   * Keep PDF Slick state portions we're interested in using in your app
   */
  let pageNumber = 1;
  let numPages = 0;

  onMount(async () => {
    /**
     * This is all happening on client side, so we'll make sure we only load it there
     */
    const { create, PDFSlick } = await import('@pdfslick/core');

    /**
     * Create the PDF Slick store 
     */
    const store = create();

    pdfSlick = new PDFSlick({
      container,
      store,
      options: {
        scaleValue: 'page-fit'
      }
    });

    /**
     * Load the PDF document
     */
    pdfSlick.loadDocument(url);
    store.setState({ pdfSlick });

    /**
     * Subscribe to state changes, and keep values of interest as reactive Svelte vars, 
     * (or alternatively we could hook these or entire PDF state into a Svelte store)
     * 
     * Also keep reference of the unsubscribe function we call on component destroy
     */
    unsubscribe = store.subscribe((s) => {
      pageNumber = s.pageNumber;
      numPages = s.numPages;
    });
  });

  onDestroy(() => unsubscribe());

	// ...
</script>

<!-- ... -->

<div class="absolute inset-0 bg-slate-200/70 pdfSlick">

  <div class="flex-1 relative h-full" id="container">
    <!--
      The important part —
      we use the reference to this `container` when creating PDF Slick instance above
    -->
    <div id="viewerContainer" class="pdfSlickContainer absolute inset-0 overflow-auto" bind:this={container}>
      <div id="viewer" class="pdfSlickViewer pdfViewer"></div>
    </div>
  </div>

  <!-- ... -->

  <!-- Use `pdfSlick`, `pageNumber` and `numPages` to create PDF pagination -->
  <div class="flex justify-center">
    <button
      on:click={() => pdfSlick?.gotoPage(Math.max(pageNumber - 1, 1))}
      disabled={pageNumber <= 1}
		>
      Show Previous Page
    </button>
    <button
      on:click={() =>  pdfSlick?.gotoPage(Math.min(pageNumber + 1, numPages))}
      disabled={pageNumber >= numPages}
    >
      Show Next Page
    </button>
  </div>

</div>

<!-- ... -->
```

<br>

[More on using PDFSlick with Svelte](https://pdfslick.dev/docs/svelte) | [Checkout the Svelte Examples](./apps/svelteweb/src)

<br>

## Motivation

[PDF.js](https://github.com/mozilla/pdf.js) is an amazing piece of software. It is also a very stable and mature one — it powers the PDF viewer in Mozilla Firefox and it's been around since 2011. However, it's all Vanilla JavaScript, and when it comes to using it with libraries like React and SolidJS (although possible) it's a litte bit hard in terms of integrating it in these Component- and reactive-like environments. PDFSlick attempts to wrap all of that fascinating functionality into one that is easier to fit in React and SolidJS worlds — as components and a reactive store.

## Core Concepts

The core of PDFSlick is within the `@pdfslick/core` package. It wraps `PDF.js`'s functionality and links it to the store. This `@pdfslick/core` package is the basis for the React and SolidJS packages, which additionally transform the store and make it suitable for the adequate library, as well as providing components for the PDF viewer and thumbnails.

Depending on your needs, at this you might find it useful to continue with learning more about using PDFSlick with React and SolidJS respsectivelly. However, if really interested you can learn more about using PDFSlick's `@pdfslick/core` package with Vanilla JS apps and with libraries other than React and SolidJS in the sections below.

<br>

[Learn more about PDFSlick](https://pdfslick.dev) | [Checkout the Examples](https://pdfslick.dev/examples)

## Local development

Use the Node version in `.nvmrc` and the npm version in the root `package.json`. Run `npm ci` from the repository root, then `npm run dev` to start the examples. Turbo builds or restores each library before starting its watcher and the apps that use it.

To run the Next.js site and watch Core and React, use `npm run dev -- --filter=web...` and open [localhost:3000](http://localhost:3000/). The trailing `...` includes the site's workspace dependencies.

To run just the vanilla demo and watch Core, use `npm run dev -- --filter=vanillajs...` and open [localhost:5173](http://localhost:5173/).

- `npm run lint` checks the repository with the shared ESLint configuration.
- `npm run test:lint` checks how the Next.js lint plugin finds workspace pages and reports internal links.
- `npm run typecheck` checks all packages and apps. Turbo builds the dependencies that supply their TypeScript declarations.
- `npm run build` creates production packages and demo sites.
- `npm run test:packages` checks the built packages for worker files, viewer styles and standalone browser exports.
- `npm run test:web` checks the exported docs layout and PDF worker after a site build.

All three packages use Vite 8 library mode. Core and React watch ESM during development. Their production builds also include standalone UMD bundles with their own PDF.js workers. Solid builds ESM and CommonJS together and ships JSX source. To rebuild Solid and Core, run `npm run build -- --filter=@pdfslick/solid` from the root.

To check one workspace and its dependencies, run `npm run typecheck -- --filter=@pdfslick/react` or substitute another workspace name.

### Continuous integration

Pull requests run the [shared checks](.github/actions/verify/action.yml) with the repository defaults and the minimum supported Node 22 and 24 versions. Node 22.20.0 uses npm 11.13.0. The other jobs use the npm version in `package.json`. The default job also runs `npm audit --audit-level=high`.

To reproduce the default checks from a clean checkout, run the following commands at the repository root.

```sh
npm ci --no-fund --no-audit
npm run lint -- --max-warnings=0
npm run test:lint
npm run typecheck
npm run build
npm run test:packages
npm run test:web
npm audit --audit-level=high
RUNNER_TEMP="$(mktemp -d)" bash .github/scripts/prepare-sites.sh
```

### Deployment and publishing

Pushes to `main` build and test all three sites. SvelteKit generates static HTML for each demo route, and PDF.js renders documents in the browser. A fresh runner in the `production` environment deploys the static sites to Cloudflare Pages. Only the deployment step receives Cloudflare credentials.

To publish, create a stable GitHub release with a `vX.Y.Z` tag on a commit in `main` that matches the versions of Core, React and Solid. The workflow skips prereleases. A read-only job verifies the workspace and packs the libraries. A fresh runner in the `npm` environment uses Node 26's bundled npm and trusted publishing to publish the tarballs with provenance. Only that job can request an OIDC token.

If a release stops midway, rerun the failed job within seven days to reuse the same tarballs. The job skips versions whose integrity matches npm and stops if the contents differ.

#### Maintainer settings

- In GitHub **Settings → Environments**, choose **Selected branches and tags** for each environment. Allow only the branch `main` for `production` and only tags matching `v*` for `npm`. Keep creation and modification of release tags restricted to trusted maintainers.
- Store `CF_ACCOUNT_ID` and `CF_API_TOKEN` as `production` environment secrets. Limit the token to Pages deployment access for the target account. Remove repository-level copies once the environment secrets work.
- In the trusted publisher settings for each npm package, use the GitHub repository `pdfslick/pdfslick`, workflow filename `publish_packages_to_npm.yml` and environment `npm`. No npm token is needed.
- In the branch protection rule for `main`, require the GitHub Actions checks `Verify (repository defaults)`, `Verify (Node 22 / npm 11)` and `Verify (Node 24)`.

### Dependency override

`@tailwindcss/typography` 0.5.20 pins `postcss-selector-parser` 6.0.10. The root `package.json` overrides it with the [patched 7.x line](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) shared with the other CSS tools.

When upgrading `@tailwindcss/typography`, try dropping its override. Check the resolved versions in the lockfile, then run `npm ci`, `npm audit` and `npm run build`.

## Author

PDFSlick was conceived and developed, and is currently maintained by [Vancho Stojkov](https://github.com/van100j), who embarked on this project with the vision of simplifying PDF integration for modern web frameworks, leveraging the power of PDF.js while providing a developer-friendly API.

## Thanks

- [Vane Kosturanov](https://kosturanov.com/portfolio/logo-branding-design) for designing the logo
- [VS Code Icons](https://github.com/microsoft/vscode-codicons) for the icons used throughout the examples
