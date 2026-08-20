/**
 * Client-side PDF text extraction utility
 */

export async function extractPdfText(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();

  try {
    // Dynamic import to prevent SSR issues
    const pdfjs = await import("pdfjs-dist");
    
    // Set worker source
    if (typeof window !== "undefined" && !pdfjs.GlobalWorkerOptions.workerSrc) {
      pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version || "3.11.174"}/pdf.worker.min.js`;
    }

    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdfDocument = await loadingTask.promise;
    const numPages = pdfDocument.numPages;

    let fullText = "";

    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      const page = await pdfDocument.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      let lastY: number | null = null;
      let pageText = "";

      for (const item of textContent.items as any[]) {
        if ("str" in item) {
          // If Y coordinate changed significantly, insert a newline
          if (lastY !== null && Math.abs(item.transform[5] - lastY) > 5) {
            pageText += "\n";
          } else if (pageText.length > 0 && !pageText.endsWith(" ") && !pageText.endsWith("\n")) {
            pageText += " ";
          }
          pageText += item.str;
          lastY = item.transform[5];
        }
      }

      fullText += pageText + "\n\n";
    }

    const cleaned = fullText.trim();
    if (!cleaned) {
      throw new Error("No readable text found in the PDF. It might be a scanned image or encrypted document.");
    }

    return cleaned;
  } catch (err: any) {
    console.warn("PDF.js extraction failed or fallback activated:", err);
    
    // Fallback: Check if file can be read as text or binary stream
    try {
      const text = await file.text();
      // Simple regex extraction of text streams in uncompressed PDF
      const streams = text.match(/\((.*?)\)\s*Tj/g);
      if (streams && streams.length > 5) {
        return streams.map(s => s.replace(/^\(|\)\s*Tj$/g, "")).join(" ");
      }
    } catch (fallbackErr) {
      // ignore
    }

    throw new Error(err.message || "Failed to parse PDF file. Please upload a standard text PDF or copy-paste text.");
  }
}
