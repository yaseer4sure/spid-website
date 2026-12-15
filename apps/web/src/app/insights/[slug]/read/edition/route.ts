import { readFile } from "node:fs/promises";
import path from "node:path";
import { hasEdition } from "@/content/research/editions";
import { getInsight } from "@/sanity/content";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight?.pdf || !hasEdition(slug, insight.pdf))
    return new Response(null, { status: 404 });
  const html = await readFile(
    path.join(process.cwd(), "src/content/research/ayede.html"),
    "utf8",
  );
  return new Response(
    html.replace("{{APPROVED_PDF}}", insight.pdf + "?dl=" + slug + ".pdf"),
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "private, no-store",
        "Referrer-Policy": "no-referrer",
      },
    },
  );
}
