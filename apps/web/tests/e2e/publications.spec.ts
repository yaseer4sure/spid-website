import { expect, test } from "@playwright/test";
const landing = "/insights/ayede-green-jobs-policy-brief";
test("public draft endpoint denies anonymous access", async ({ request }) => {
  expect((await request.get("/api/draft-mode/enable")).status()).toBe(401);
});
test.describe("published AYEDE fixture", () => {
  test.skip(
    process.env.SPID_LIVE_CMS !== "1",
    "Requires the published production brief",
  );
  test("approved publication, PDF and isolated reading edition", async ({
    page,
    request,
  }) => {
    test.setTimeout(120000);
    await page.goto(landing);
    const article = page.locator("article.section");
    await expect(article.locator("figure img").first()).toHaveAttribute(
      "alt",
      /\S/,
    );
    expect(await article.locator("p").count()).toBeGreaterThan(3);
    await expect(article.locator('a[href="/our-work/ayede"]')).toBeVisible();
    await expect(article).not.toContainText(
      /Why local evidence matters|Connected to CPI4CG/,
    );
    const href = await article.getByText("Download PDF").getAttribute("href");
    const pdf = await request.get(href!);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
    await article.getByText("Read online").click();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(
      page.frameLocator("iframe.report-edition").locator("#dl-pdf"),
    ).toHaveAttribute("href", href!);
    const raw = await request.get(landing + "/read/edition");
    expect(raw.headers()["content-security-policy"]).toContain(
      "sandbox allow-scripts",
    );
    expect(raw.headers()["content-security-policy"]).not.toContain(
      "allow-same-origin",
    );
    expect(raw.headers()["x-robots-tag"]).toContain("noindex");
  });
  test("discovery follows published relationships and filters", async ({
    page,
  }) => {
    test.setTimeout(120000);
    for (const route of [
      "/",
      "/insights",
      "/our-work/ayede",
      "/insights?type=policyBrief",
      "/insights/category/climate-policy-analysis",
      "/our-work/cpi4cg",
      "/insights?type=research",
    ]) {
      await page.goto(route);
      await expect(
        page.locator('.publication-entry h3 a[href="' + landing + '"]'),
      ).toHaveCount(
        route.includes("cpi4cg") || route.includes("type=research") ? 0 : 1,
      );
      expect(
        await page.locator(".publication-feature").count(),
      ).toBeLessThanOrEqual(1);
    }
  });
});
