import { describe, expect, it } from "vitest";
import { loggableSearch } from "@/lib/search-log";

describe("loggableSearch", () => {
  it("ignores searches too short to mean anything", () => {
    expect(loggableSearch("")).toBeNull();
    expect(loggableSearch(" ab ")).toBeNull();
  });

  it("trims, lowercases and collapses spaces so one fish counts once", () => {
    expect(loggableSearch("  Bolivian   Ram ")).toBe("bolivian ram");
  });

  it("caps long input", () => {
    expect(loggableSearch("x".repeat(200))).toHaveLength(60);
  });
});
