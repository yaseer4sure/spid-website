// Editions are paired with one reviewed public Resource. A replacement needs review.
const editions = [
  {
    slug: "ayede-green-jobs-policy-brief",
    pdfId: "f5d0b9816e7b62a5965bc707d320d0d7f0c414e5",
    readLabel: "Read online",
    downloadLabel: "Download PDF",
    format: "ayede",
  },
  {
    slug: "youth-climate-skills-needs-assessment-2026",
    pdfId: "65696fad97713fbdab32d8060d41e3316d555e1e",
    readLabel: "Read Full Report",
    downloadLabel: "Download Research Summary (PDF)",
    format: "pages",
  },
] as const;

export function getEdition(slug: string, pdf?: string | null) {
  return editions.find(
    (item) => item.slug === slug && pdf?.endsWith("/" + item.pdfId + ".pdf"),
  );
}

export function downloadLabel(slug: string) {
  return (
    editions.find((item) => item.slug === slug)?.downloadLabel ?? "Download PDF"
  );
}
