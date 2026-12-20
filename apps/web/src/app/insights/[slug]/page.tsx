import { getEdition, downloadLabel } from "@/content/research/editions";
import {
  Figure,
  RichText,
  approvedImage,
} from "@/components/content/CmsContent";
import { labels } from "@/components/content/Publications";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getInsight } from "@/sanity/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const insight = await getInsight((await params).slug);
  if (!insight) return {};
  const title = insight.seo?.metaTitle || insight.title;
  const description = insight.seo?.metaDescription || insight.summary;
  const url = insight.seo?.canonicalUrl || "/insights/" + insight.slug;
  const image =
    approvedImage(insight.seo?.openGraphImage) ||
    approvedImage(insight.featuredImage);
  const images = image ? [{ url: image.url, alt: image.alt }] : [];
  return {
    title,
    description,
    robots:
      insight.seo?.noIndex || insight.seo?.noFollow
        ? { index: !insight.seo.noIndex, follow: !insight.seo.noFollow }
        : undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: insight.seo?.socialTitle || title,
      description: insight.seo?.socialDescription || description,
      url,
      images,
      publishedTime: insight.publishedAt,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: insight.seo?.socialTitle || title,
      description: insight.seo?.socialDescription || description,
      images,
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const insight = await getInsight((await params).slug);
  if (!insight) notFound();
  const edition = getEdition(insight.slug, insight.pdf);
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: insight.title },
          ]}
        />
      </div>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">
            {labels[insight.contentType] ?? insight.contentType}
          </p>
          <h1 className="h1">{insight.title}</h1>
          <p className="lead">{insight.summary}</p>
          <p>
            {insight.organisationAuthor && (
              <>By {insight.organisationAuthor} · </>
            )}
            <time dateTime={insight.publishedAt}>
              {new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
                new Date(insight.publishedAt),
              )}
            </time>
          </p>
        </div>
      </header>
      <article className="section">
        <div className="container prose">
          <Figure image={insight.featuredImage} />
          <RichText blocks={insight.body} />
          {edition && (
            <ButtonLink href={"/insights/" + insight.slug + "/read"}>
              {edition.readLabel}
            </ButtonLink>
          )}
          {insight.pdf && (
            <p>
              <a
                className="button button-primary"
                href={
                  insight.pdf +
                  "?dl=" +
                  encodeURIComponent(insight.slug) +
                  ".pdf"
                }
              >
                {downloadLabel(insight.slug)}
              </a>
            </p>
          )}
          {insight.relatedProgrammes?.map(
            (programme) =>
              programme && (
                <p key={programme.slug}>
                  <ButtonLink
                    href={"/our-work/" + programme.slug}
                    variant="secondary"
                  >
                    {programme.title}
                  </ButtonLink>
                </p>
              ),
          )}
        </div>
      </article>
      <section className="section mist">
        <div className="container cta-panel">
          <h2 className="h2">Turn evidence into collaboration</h2>
          <p>Explore research, programme and partnership pathways with SPiD.</p>
          <ButtonLink href="/get-involved">Get involved</ButtonLink>
        </div>
      </section>
    </>
  );
}
