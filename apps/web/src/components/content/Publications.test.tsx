import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { selectPublications } from "./Publications";
import { approvedImage, RichText } from "./CmsContent";
import type { PUBLICATIONS_QUERYResult } from "@/sanity/types";
import { INSIGHT_BY_SLUG_QUERY } from "@/sanity/queries";
vi.mock("@/sanity/content", () => ({}));
const item = (
  slug: string,
  programme: string,
  featured = false,
): PUBLICATIONS_QUERYResult[number] => ({
  _id: slug,
  title: slug,
  slug,
  summary: "",
  publishedAt: "",
  _updatedAt: "",
  contentType: programme === "ayede" ? "policyBrief" : "research",
  featured,
  noIndex: false,
  image: null,
  programmes: [programme],
});
const a = item("brief", "ayede"),
  v = item("voices-from-the-ward", "cpi4cg", true);
it("filters by relationship and type without duplicate cards", () => {
  expect(selectPublications([a, v, v], { programme: "cpi4cg" })).toEqual([v]);
  expect(selectPublications([a, v], { filter: "policyBrief" })).toEqual([a]);
  expect(selectPublications([a, v], { programme: "ayede" })).toEqual([a]);
});
it("prioritises explicit home choice, featured, then newest within three slots", () => {
  const b = item("second", "ayede");
  expect(
    selectPublications([a, b, v, item("older", "ayede")], {
      home: true,
      selected: b.slug,
    }),
  ).toEqual([b, v, a]);
});
it("renders portable text including emphasis", () => {
  render(
    <RichText
      blocks={[
        {
          _type: "block",
          _key: "a",
          style: "normal",
          markDefs: [],
          children: [
            { _type: "span", _key: "b", marks: ["strong"], text: "Evidence" },
          ],
        },
      ]}
    />,
  );
  expect(screen.getByText("Evidence").tagName).toBe("STRONG");
});
it("uses replacement photos and withholds unapproved or uncredited images", () => {
  const photo = { alt: "Portrait", url: "old", usageStatus: "approved" };
  expect(approvedImage({ ...photo, url: "new" })?.url).toBe("new");
  for (const usageStatus of [
    "restricted",
    "pendingApproval",
    "internalOnly",
    "approvedWithCredit",
  ])
    expect(approvedImage({ ...photo, usageStatus })).toBeNull();
  expect(approvedImage({ ...photo, alt: "" })).toBeNull();
});
it("gates the file inside the Resource dereference", () => {
  const projection = INSIGHT_BY_SLUG_QUERY.split('"pdf":')[1].split(
    '"relatedProgrammes"',
  )[0];
  for (const gate of [
    "primaryResource->",
    "isPublic==true",
    '!(_id in path("drafts.**"))',
    'file.asset->mimeType=="application/pdf"',
  ])
    expect(projection).toContain(gate);
});
