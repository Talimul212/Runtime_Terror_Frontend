/** Reads the text of a PDF in the browser. The file itself is never uploaded. */
export const readPdf = async (file: File) => {
  // pdf.js only works in the browser, so it is loaded when a file is chosen.
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();

  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data }).promise;
  let text = "";
  for (let number = 1; number <= pdf.numPages; number++) {
    const content = await (await pdf.getPage(number)).getTextContent();
    // hasEOL marks the end of a printed line, so the lines of the CV stay apart.
    text += content.items
      .map((item) =>
        "str" in item ? item.str + (item.hasEOL ? "\n" : " ") : "",
      )
      .join("");
    text += "\n";
  }
  return text.replace(/[^\S\n]+/g, " ").trim();
};
