import { describe, expect, it } from "vitest";
import { isVisualiserHostnameAllowed } from "./visualiser-availability";

const PROJECT_ID = "6c43dbbc-b4ba-4ad0-858c-290e909adfd3";

describe("visualiser availability", () => {
  it.each([
    "localhost",
    "127.0.0.1",
    `id-preview--${PROJECT_ID}.lovable.app`,
    `id-preview-6--${PROJECT_ID}.lovable.app`,
    `id-preview-abc1234--${PROJECT_ID}.lovable.app`,
    "preview--fishtankr.lovable.app",
    "preview-2--fishtankr.lovable.app",
    `project--${PROJECT_ID}-dev.lovable.app`,
    `live--${PROJECT_ID}.katies-workspace.lovable.app`,
  ])("keeps the visualiser available on %s", (hostname) => {
    expect(isVisualiserHostnameAllowed(hostname)).toBe(true);
  });

  it.each([
    "fishtankr.com",
    "www.fishtankr.com",
    "fishtankr.lovable.app",
    `project--${PROJECT_ID}.lovable.app`,
    `id-preview--${PROJECT_ID}.lovable.app.example.com`,
    `live--${PROJECT_ID}.workspace.extra.lovable.app`,
    "another-site.lovable.app",
  ])("hides the visualiser on %s", (hostname) => {
    expect(isVisualiserHostnameAllowed(hostname)).toBe(false);
  });
});
