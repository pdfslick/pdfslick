import { useState, useEffect, useCallback, RefCallback, useMemo, useRef } from "react";
import { StoreApi } from "zustand";
import { useStoreWithEqualityFn } from "zustand/traditional";
import { create, PDFSlick } from "@pdfslick/core";
import type {
  PDFSlickState,
  PDFSlickOptions,
  PDFException,
} from "@pdfslick/core";
import PDFSlickViewer from "./PDFSlickViewer";
import { PDFSlickThumbnails } from "./PDFSlickThumbnails";

export { PDFSlickViewer };

export type TUsePDFSlickStore = {
  (): PDFSlickState;
  <T>(
    selector: (state: PDFSlickState) => T,
    equals?: ((a: T, b: T) => boolean) | undefined
  ): T;
};

type TUsePDFSlick = (
  url: string | URL | ArrayBuffer | undefined,

  options?: PDFSlickOptions
) => {
  isDocumentLoaded: boolean;
  viewerRef: RefCallback<HTMLElement>;
  thumbsRef: RefCallback<HTMLElement>;
  store: StoreApi<PDFSlickState>;
  usePDFSlickStore: TUsePDFSlickStore;
  PDFSlickViewer: typeof PDFSlickViewer;
  PDFSlickThumbnails: typeof PDFSlickThumbnails;
  error: PDFException | null;
};

export function createStore(store: StoreApi<PDFSlickState>) {
  function usePDFSlickStore(): PDFSlickState;
  function usePDFSlickStore<T>(
    selector: (state: PDFSlickState) => T,
    equals?: (a: T, b: T) => boolean
  ): T;
  function usePDFSlickStore<T>(
    selector?: (state: PDFSlickState) => T,
    equals?: (a: T, b: T) => boolean
  ) {
    return useStoreWithEqualityFn(store, selector!, equals);
  }

  return usePDFSlickStore;
}

/**
 *
 * @param url PDF Document path
 * @param options PDFSlick Options
 * @returns
 */
export const usePDFSlick: TUsePDFSlick = (url, options) => {
  const [isDocumentLoaded, setIsDocumentLoaded] = useState(false);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const thumbs = useRef<HTMLDivElement | null>(null);
  const loadOptions = useRef(options);
  const [error, setError] = useState<PDFException | null>(null);

  const store = useMemo<StoreApi<PDFSlickState>>(() => create(), []);
  const usePDFSlickStore = useMemo<TUsePDFSlickStore>(
    () => createStore(store),
    [store]
  );

  const viewerRef = useCallback((node: HTMLDivElement) => {
    if (node !== null) {
      setContainer(node);
    }
  }, []);

  const thumbsRef = useCallback((node: HTMLDivElement | null) => {
    thumbs.current = node;
  }, []);

  // Inline options and late thumbnail mounts must not recreate a loaded viewer.
  useEffect(() => {
    loadOptions.current = options;
  }, [options]);

  useEffect(() => {
    if (url && container) {
      const options = loadOptions.current;
      const pdfSlick = new PDFSlick({
        container,
        thumbs: thumbs.current ?? undefined,
        store,
        options,
        onError: (err) => setError(err),
      });

      pdfSlick.loadDocument(url, options).then(() => {
        setIsDocumentLoaded(true);
      });
      store.setState({ pdfSlick });
    }
  }, [url, container, store]);

  return {
    isDocumentLoaded,
    viewerRef,
    thumbsRef,
    usePDFSlickStore,
    store,
    PDFSlickViewer,
    PDFSlickThumbnails,
    error,
  };
};
