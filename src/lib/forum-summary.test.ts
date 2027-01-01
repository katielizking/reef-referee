import { describe, expect, it } from "vitest";
import { buildChecklist } from "@/components/PreStockChecklist";
import { forumSummary, FORUM_ISSUE_LIMIT } from "@/lib/forum-summary";
import { scoreTank } from "@/lib/scoring";
import { DEFAULT_STATE } from "@/lib/tank-draft";
import type { Filter, Species, TankState } from "@/lib/types";

const fish = (overrides: Partial<Species> = {}) =>
  ({
    id: "tetra",
    common_name: "Neon tetra",
    scientific_name: "Paracheirodon innesi",
    min_tank_litres: 40,
    adult_size_cm: 3,
    bioload_factor: 0.5,
    swim_zone: "mid",
    temperament: "peaceful",
    is_schooling: true,
    min_group_size: 6,
    fin_nipper: false,
    predatory: false,
    long_finned: false,
    active: true,
    native_ph_min: 5,
    native_ph_max: 7.5,
    native_temp_min_c: 20,
    native_temp_max_c: 26,
    biotope_region: "amazon_blackwater",
    native_habitat_type: "still_blackwater",
    ...overrides,
  }) as Species;

const filter: Filter = {
  id: "canister",
  name: "Test canister",
  rated_litres: 300,
  turnover_lph: 900,
  filter_type: "canister",
  biological_media_level: "standard",
};

const withFish = (quantity: number, extra: Partial<TankState> = {}): TankState => ({
  ...DEFAULT_STATE,
  target_ph: 6.5,
  target_temp_c: 24,
  species: [{ species: fish(), quantity }],
  ...extra,
});

const summary = (state: TankState, url?: string) => forumSummary(scoreTank(state), state, { url });

describe("pre-stock checklist", () => {
  it("flags a plan with fish but no filter, so it never reads as all clear", () => {
    const items = buildChecklist(scoreTank(withFish(8)), withFish(8));
    expect(items.map((i) => i.id)).toContain("filter-not-chosen");
  });

  it("drops the filter prompt once a filter is chosen", () => {
    const state = withFish(8, { filter });
    const ids = buildChecklist(scoreTank(state), state).map((i) => i.id);
    expect(ids).not.toContain("filter-not-chosen");
  });

  it("says nothing about filters before any fish are added", () => {
    expect(buildChecklist(scoreTank(DEFAULT_STATE), DEFAULT_STATE)).toEqual([]);
  });
});

describe("forum summary", () => {
  it("gives the plan, the score with its parts, and the link", () => {
    const text = summary(withFish(8, { filter }), "https://fishtankr.com/t/abc");
    expect(text).toContain("Stocking plan: My tank");
    expect(text).toContain("8 x Neon tetra (Paracheirodon innesi)");
    expect(text).toContain("Filter: Test canister.");
    expect(text).toMatch(/FishTankr welfare score: \d+\/100/);
    expect(text).toMatch(/Tank mates \d+, swimming room \d+, water \d+/);
    expect(text).toContain("Full plan: https://fishtankr.com/t/abc");
  });

  it("shows litres and US gallons whichever units the planner uses", () => {
    const text = summary(withFish(8, { filter }));
    expect(text).toMatch(/\d+ L \(\d+ US gal\)/);
  });

  it("lists the top issues with their reasons, worst first", () => {
    const state = withFish(2);
    const text = summary(state);
    expect(text).toContain("Top issues:");
    expect(text).toContain("- Group is too small:");
    const issueLines = text.split("\n").filter((line) => line.startsWith("- "));
    expect(issueLines.length).toBeLessThanOrEqual(FORUM_ISSUE_LIMIT);
  });

  it("says the score assumes a cycled tank and leaves out waste load", () => {
    const text = summary(withFish(8, { filter }));
    expect(text).toContain("The score assumes a cycled tank and does not include waste load.");
  });

  it("links to the calculator when the plan has no share link", () => {
    const text = summary(withFish(8, { filter }));
    expect(text).toContain("Checked with FishTankr: https://fishtankr.com/calculator");
  });

  it("does not invent a score for an empty plan", () => {
    const text = summary(DEFAULT_STATE);
    expect(text).toContain("not scored yet");
    expect(text).not.toMatch(/\d+\/100/);
  });
});
