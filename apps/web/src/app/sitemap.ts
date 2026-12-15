import { publicClient } from "@/sanity/client";
import { PUBLICATIONS_QUERY } from "@/sanity/queries";
import type { MetadataRoute } from "next";
import {
  voicesFromTheWard,
  voicesFromTheWardIsApproved,
} from "@/content/research/voicesFromTheWard";
import { insightCategories } from "@/content/insightCategories";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://spidclimateresilience.org"
  ).replace(/\/+$/, "");
  const paths = [
    "",
    "/about",
    "/our-work",
    "/our-work/cpi4cg",
    "/our-work/ayede",
    "/impact",
    "/partners",
    "/insights",
    "/get-involved",
    "/contact",
    "/donate",
  ];
  paths.push(
    ...insightCategories.map(({ slug }) => `/insights/category/${slug}`),
  );
  if (voicesFromTheWardIsApproved) paths.push(voicesFromTheWard.landingPath);
  const publications = await publicClient?.fetch(
    PUBLICATIONS_QUERY,
    { includeDrafts: false },
    { cache: "no-store" },
  );
  for (const item of publications ?? [])
    if (item.slug && !item.noIndex) paths.push("/insights/" + item.slug);
  return Array.from(new Set(paths)).map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
