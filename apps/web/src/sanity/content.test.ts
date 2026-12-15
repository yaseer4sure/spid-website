import { it, vi, expect } from "vitest";
import { getPublications, getInsight, getAboutContent } from "./content";
const { fetchPublic, fetchPreview, draft } = vi.hoisted(() => ({
  fetchPublic: vi.fn(),
  fetchPreview: vi.fn(),
  draft: vi.fn(),
}));
vi.mock("next/headers", () => ({ draftMode: draft }));
vi.mock("./client", () => ({
  publicClient: { fetch: fetchPublic },
  previewClient: () => ({ withConfig: () => ({ fetch: fetchPreview }) }),
}));
it("reads current published data without sharing preview results", async () => {
  draft.mockResolvedValue({ isEnabled: true });
  await getInsight("sample");
  expect(fetchPreview).toHaveBeenCalledWith(
    expect.any(String),
    { slug: "sample", includeDrafts: true },
    { cache: "no-store" },
  );
  draft.mockResolvedValue({ isEnabled: false });
  fetchPublic
    .mockResolvedValueOnce([{ slug: "new" }])
    .mockResolvedValueOnce([]);
  expect(await getPublications()).toEqual([{ slug: "new" }]);
  expect(await getPublications()).toEqual([]);
  await getInsight("sample");
  await getAboutContent();
  expect(fetchPublic).toHaveBeenCalledTimes(4);
  for (const [, params, options] of fetchPublic.mock.calls) {
    expect(params.includeDrafts).toBe(false);
    expect(options.cache).toBe("no-store");
  }
});
