import { test, expect } from "@playwright/test";
const landing = "/insights/youth-climate-skills-needs-assessment-2026";
const pdfLabel = "Download Research Summary (PDF)";
test.describe("Published youth research", () => {
  test.skip(
    process.env.SPID_LIVE_CMS !== "1",
    "Requires approved Sanity records",
  );
  test("links the full report and a separate published research summary", async ({
    page,
    request,
  }) => {
    test.setTimeout(120000);
    for (const path of ["/", "/insights", "/insights?type=research"]) {
      await page.goto(path);
      await expect(
        page.locator('.publication-entry h3 a[href="' + landing + '"]'),
      ).toHaveCount(1);
    }
    await page.goto(landing);
    await expect(page.locator("h1")).toHaveText(
      "Youth Climate Skills Needs Assessment Report 2026",
    );
    await expect(
      page.locator('meta[name="robots"][content*="noindex"]'),
    ).toHaveCount(0);
    const pdf = await page
      .getByRole("link", { name: pdfLabel })
      .getAttribute("href");
    expect(pdf).toContain("/65696fad97713fbdab32d8060d41e3316d555e1e.pdf?dl=");
    const response = await request.get(pdf!);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
    await page.getByRole("link", { name: "Read Full Report" }).click();
    await expect(page).toHaveURL(new RegExp(landing + "/read$"));
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex, follow/,
    );
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      new RegExp(landing + "$"),
    );
    await expect(page.getByRole("link", { name: pdfLabel })).toHaveAttribute(
      "href",
      pdf!,
    );
    await expect(
      page.getByRole("link", { name: "Back to publication" }),
    ).toHaveAttribute("href", landing);
    const raw = await request.get(landing + "/read/edition");
    expect(raw.headers()["x-robots-tag"]).toContain("noindex");
    expect(raw.headers()["content-security-policy"]).toContain(
      "sandbox allow-scripts",
    );
    expect(raw.headers()["content-security-policy"]).not.toContain(
      "allow-same-origin",
    );
    expect(await raw.text()).toContain("script-src 'sha256-");
  });
  test("fits the original pages, navigates and enlarges figures and tables", async ({
    page,
  }) => {
    test.setTimeout(90000);
    await page.goto(landing + "/read");
    await expect(page.locator("iframe.report-edition")).toHaveAttribute(
      "sandbox",
      "allow-scripts",
    );
    const frame = page.frameLocator("iframe.report-edition");
    await expect(frame.locator(".page")).toHaveCount(33);
    await expect(frame.locator("svg.chart")).toHaveCount(16);
    await expect(frame.locator("table.tbl")).toHaveCount(13);
    await expect(frame.locator(".reader-controls")).toBeVisible();
    expect(
      await frame
        .locator("html")
        .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
    ).toBe(true);
    await frame.getByRole("button", { name: "Contents" }).click();
    await frame.locator(".toc-row").filter({ hasText: "Key findings" }).click();
    await expect(frame.locator("#report-page-6")).toBeFocused();
    await frame.getByLabel("Page zoom").selectOption("1.5");
    await frame.getByLabel("Page zoom").selectOption("fit");
    await frame.getByLabel("Go to page").selectOption("8");
    await frame.locator(".reader-target:has(svg.chart)").first().press("Enter");
    await expect(frame.locator("dialog svg.chart")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(frame.locator("dialog")).not.toBeVisible();
    await frame.locator(".reader-target:has(table)").first().click();
    await expect(frame.locator("dialog table")).toBeVisible();
    await frame.getByRole("button", { name: "Close", exact: true }).click();
    await expect(frame.locator("dialog")).not.toBeVisible();
  });
});
