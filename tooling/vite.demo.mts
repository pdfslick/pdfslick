// Cache the PDF.js engine separately from the viewer and each demo's UI.
export const pdfjsOutput = {
  codeSplitting: {
    groups: [
      { name: "pdfjs", test: /[/\\]pdfjs-dist[/\\]build[/\\]pdf\.mjs$/ },
    ],
  },
};
