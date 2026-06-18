import type { DocFile } from "./types";

export async function exportPdf(doc: DocFile, element: HTMLElement) {
  const mod = await import("html2pdf.js");
  const html2pdf = (mod as any).default || (mod as any);
  const filename = `${slug(doc.name || "documento")}.pdf`;

  // Clone with a print-friendly white theme
  const clone = element.cloneNode(true) as HTMLElement;
  clone.classList.add("pdf-export");
  const wrapper = document.createElement("div");
  wrapper.style.cssText = `
    background:#0b0b10;color:#ececf0;padding:48px 56px;font-family:Inter,sans-serif;
    width:794px;
  `;
  wrapper.appendChild(clone);

  await (html2pdf() as any)
    .set({
      margin: 0,
      filename,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, backgroundColor: "#0b0b10", useCORS: true },
      jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"] },
    })
    .from(wrapper)
    .save();
}

function slug(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
