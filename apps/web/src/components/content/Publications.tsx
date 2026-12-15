import Link from "next/link";
import { Figure } from "./CmsContent";
import { PublicationFeature } from "./PublicationFeature";
import { getPublications } from "@/sanity/content";
import type { PUBLICATIONS_QUERYResult } from "@/sanity/types";
import { voicesFromTheWard as voices } from "@/content/research/voicesFromTheWard";

export const labels: Record<string, string> = {
  policyBrief: "Policy brief",
  research: "Research",
  blog: "Blog",
  pressRelease: "Press release",
  communityStory: "Community story",
  programmeUpdate: "Programme update",
};
type Options = {
  programme?: string;
  filter?: string;
  home?: boolean;
  selected?: string;
};
export function selectPublications(
  items: PUBLICATIONS_QUERYResult,
  { programme, filter, home, selected }: Options,
) {
  const unique = new Map(
    items
      .filter(
        (item) =>
          item.slug &&
          (!programme || item.programmes?.includes(programme)) &&
          (!filter || item.contentType === filter),
      )
      .map((item) => [item.slug, item]),
  );
  const list = Array.from(unique.values());
  const rank = (item: PUBLICATIONS_QUERYResult[number]) =>
    item.slug === selected ? 2 : item.featured ? 1 : 0;
  return home ? list.sort((a, b) => rank(b) - rank(a)).slice(0, 3) : list;
}
export async function Publications(options: Options) {
  const items = await getPublications();
  if (!items)
    return options.programme === "ayede" ||
      (options.filter && options.filter !== "research") ? null : (
      <PublicationFeature compact />
    );
  const list = selectPublications(items, options);
  if (!list.length)
    return options.programme ? null : (
      <p>No publications in this selection yet.</p>
    );
  return (
    <div className="publication-list">
      {options.programme && <h2 className="h2">Related publications</h2>}
      {list.map((item) =>
        item.slug === voices.slug ? (
          <PublicationFeature key={item.slug} compact />
        ) : (
          <article key={item.slug} className="card publication-entry">
            <Figure image={item.image} />
            <div>
              <p className="eyebrow">
                {labels[item.contentType] ?? item.contentType}
              </p>
              <h3 className="h2">
                <Link href={"/insights/" + item.slug}>{item.title}</Link>
              </h3>
              <p>{item.summary}</p>
              <Link
                className="button button-secondary"
                href={"/insights/" + item.slug}
              >
                View publication
              </Link>
            </div>
          </article>
        ),
      )}
    </div>
  );
}
