import { For, createSignal, createEffect, Accessor } from "solid-js";
import { JSX, Portal } from "@solidjs/web";
import { createElementSize } from "@solid-primitives/resize-observer";
import type { PDFSlick, PDFSlickState } from "@pdfslick/solid";

export type PDFSlickThumbProps = {
  pageNumber: number;
  width: number;
  height: number;
  scale: number;
  rotation: number;
  loaded: boolean;
  pageLabel: string | null;
  src: string | null;
};

export type PDFSlickThumbnailsContainerProps = {
  children: ({
    pageNumber,
    src,
    width,
    height,
    scale,
    rotation,
    pageLabel,
    loaded,
  }: PDFSlickThumbProps) => JSX.Element;
  thumbsRef: (instance: HTMLElement) => void;
  store: PDFSlickState;
  pdfSlick: Accessor<PDFSlick | null>;
  class?: string;
  classList?: Record<string, boolean>;
};

export function PDFSlickThumbnails(props: PDFSlickThumbnailsContainerProps) {
  const [resizeRef, setResizeRef] = createSignal<HTMLElement>();
  const size = createElementSize(resizeRef);

  createEffect(
    () => ({
      width: size.width,
      height: size.height,
      pdfSlick: props.pdfSlick(),
    }),
    ({ width, height, pdfSlick }) => {
      if (width && height) pdfSlick?.forceRendering();
    },
  );

  return (
    <div
      ref={(el) => {
        props.thumbsRef(el);
        setResizeRef(el);
      }}
      class={[props.class ?? "", props.classList ?? {}]}
      style={{
        position: "absolute",
        overflow: "auto",
        inset: 0,
      }}
    >
      <For each={Array.from(props.store.thumbnailViews.values())}>
        {(view) => (
          <Portal mount={view.div}>
            {props.children(props.store.thumbnails.get(view.id)!)}
          </Portal>
        )}
      </For>
    </div>
  );
}
