import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getEdition } from "@/content/research/editions";
import { getInsight } from "@/sanity/content";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const insight = await getInsight(slug);
  const edition = getEdition(slug, insight?.pdf);
  if (!insight?.pdf || !edition) return new Response(null, { status: 404 });
  // Only literal bundled paths are read, never CMS HTML or user-supplied paths.
  const base = path.join(process.cwd(), "src/content/research");
  let html: string;
  if (edition.format === "pages") {
    const [source, css, script] = await Promise.all([
      readFile(path.join(base, "youth-climate-skills.html"), "utf8"),
      readFile(path.join(base, "page-reader.css"), "utf8"),
      readFile(path.join(base, "page-reader.js"), "utf8"),
    ]);
    const digest = createHash("sha256")
      .update(script.replace(/\r\n?/g, "\n"))
      .digest("base64");
    const policy = `<meta http-equiv="Content-Security-Policy" content="script-src 'sha256-${digest}'; connect-src 'none'">`;
    html = source
      .replace("<head>", () => "<head>" + policy)
      .replace("</head>", () => "<style>" + css + "</style></head>")
      .replace("</body>", () => "<script>" + script + "</script></body>");
  } else {
    const source = await readFile(path.join(base, "ayede.html"), "utf8");
    html = source.replace(
      "{{APPROVED_PDF}}",
      insight.pdf + "?dl=" + slug + ".pdf",
    );
  }
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
