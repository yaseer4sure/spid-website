import Link from "next/link";
import { notFound } from "next/navigation";
import { getInsight } from "@/sanity/content";
import { hasEdition } from "@/content/research/editions";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return {
    robots: { index: false, follow: true },
    alternates: { canonical: "/insights/" + (await params).slug },
  };
}
export default async function Reader({ params }: Props) {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight?.pdf || !hasEdition(slug, insight.pdf)) notFound();
  const landing = "/insights/" + slug;
  return (
    <div className="report-reader">
      <div className="report-reader-bar">
        <Link href={landing}>Back to publication</Link>
        <a href={insight.pdf + "?dl=" + slug + ".pdf"}>Download PDF</a>
      </div>
      <iframe
        className="report-edition"
        title={"Full report: " + insight.title}
        sandbox="allow-scripts allow-downloads allow-modals"
        src={landing + "/read/edition"}
      />
    </div>
  );
}
