import { expect, it } from "vitest";
import { getEdition, downloadLabel } from "./editions";
const youth = "youth-climate-skills-needs-assessment-2026";
const pdf =
  "https://cdn.sanity.io/files/example/production/65696fad97713fbdab32d8060d41e3316d555e1e.pdf";
it("requires the reviewed slug and its exact public file", () => {
  expect(getEdition(youth, pdf)?.readLabel).toBe("Read Full Report");
  expect(getEdition("ayede-green-jobs-policy-brief", pdf)).toBeUndefined();
  expect(getEdition(youth, null)).toBeUndefined();
  expect(getEdition(youth, pdf.replace("65696", "11111"))).toBeUndefined();
  expect(getEdition("../" + youth, pdf)).toBeUndefined();
  expect(downloadLabel(youth)).toBe("Download Research Summary (PDF)");
  expect(downloadLabel("ayede-green-jobs-policy-brief")).toBe("Download PDF");
});
