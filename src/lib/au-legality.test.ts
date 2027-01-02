import { describe, expect, it } from "vitest";
import { JURISDICTIONS, stateAddWarning, stateEntries, stateLegality } from "./au-legality";

const src = {
  source_label: "A government list",
  source_url: "https://example.gov.au/list",
  source_date: "June 2026",
};

const everywhere = JURISDICTIONS.map((j) => ({
  j: j.code,
  status: "banned",
  note: "Banned here.",
  ...src,
}));

describe("stateLegality", () => {
  it("says not checked when the state lists were never reviewed", () => {
    const l = stateLegality({ legal_by_state: [], legal_states_reviewed_on: null });
    expect(l.reviewed).toBe(false);
    expect(l.rows).toHaveLength(8);
    expect(l.rows.every((r) => r.label === "Not checked yet")).toBe(true);
    expect(stateAddWarning({ legal_by_state: [], legal_states_reviewed_on: null })).toBeNull();
  });

  it("never calls a fish legal when no list names it", () => {
    const l = stateLegality({ legal_by_state: [], legal_states_reviewed_on: "2027-01-02" });
    expect(l.rows.every((r) => r.label === "No listing found")).toBe(true);
    expect(l.rows.every((r) => r.sources.length > 0)).toBe(true);
    expect(l.headline).toMatch(/Not on any state or territory banned or threatened list/);
    expect(JSON.stringify(l)).not.toMatch(/\blegal to keep\b/i);
  });

  it("flags a fish banned in every jurisdiction", () => {
    const s = { legal_by_state: everywhere, legal_states_reviewed_on: "2027-01-02" };
    expect(stateLegality(s).headline).toBe("Banned in every state and territory");
    expect(stateAddWarning(s)).toMatch(/^Banned in every Australian state and territory/);
  });

  it("names the states that need a permit and keeps the national listing apart", () => {
    const s = {
      legal_by_state: [
        { j: "NSW", status: "permit", note: "Endangered in NSW.", ...src },
        { j: "SA", status: "protected_wild", note: "Protected in SA.", ...src },
        { j: "TAS", status: "check", note: "Not on the list.", ...src },
        { j: "AU", status: "protected_wild", note: "Listed nationally.", ...src },
      ],
      legal_states_reviewed_on: "2027-01-02",
    };
    const l = stateLegality(s);
    expect(l.rows.find((r) => r.code === "NSW")?.label).toBe("Permit needed");
    expect(l.rows.find((r) => r.code === "TAS")?.sources[0].url).toBe(src.source_url);
    expect(l.national?.note).toBe("Listed nationally.");
    expect(l.headline).toBe(
      "Permit needed in NSW; protected in the wild in SA; check first in TAS",
    );
    expect(stateAddWarning(s)).toBe(
      "Keeping it needs a permit in NSW. This does not affect the welfare score.",
    );
  });

  it("ignores malformed entries", () => {
    const broken = [{ j: "NSW", status: "legal" }, null, 3] as never;
    expect(stateEntries({ legal_by_state: broken })).toEqual([]);
    expect(stateEntries({ legal_by_state: "oops" as never })).toEqual([]);
  });
});
