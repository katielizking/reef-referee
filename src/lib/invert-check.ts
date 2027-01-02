/**
 * Invertebrate checks.
 *
 * Shrimp, snails, crayfish and crabs sit outside the welfare score on purpose.
 * The score is built and tested against fish data, and the capacity model has
 * never been calibrated for invertebrates. These checks are reported on their
 * own, in plain language, and never change the overall score.
 */
import { JURISDICTIONS, stateLegality } from "./au-legality";
import type { Invertebrate, Species, TankState } from "./types";

export type InvertSeverity = "critical" | "caution" | "note";

export interface InvertIssue {
  code:
    | "tank_too_small"
    | "group_too_small"
    | "ph_outside_range"
    | "temp_outside_range"
    | "eaten_by_fish"
    | "hunts_tank_mates"
    | "needs_land"
    | "check_local_rules";
  severity: InvertSeverity;
  subject: string;
  reason: string;
  fix: string;
  /** Government lists behind a check_local_rules issue. */
  sources?: { label: string; url: string; version: string }[];
}

/** No live freshwater shrimp, snail, crayfish or crab is on the EPBC Live Import List. */
export const INVERT_IMPORT_NOTE =
  "It cannot be imported into Australia, so any sold here are locally bred.";

function listNames(codes: string[]): string {
  if (codes.length <= 1) return codes.join("");
  return `${codes.slice(0, -1).join(", ")} and ${codes[codes.length - 1]}`;
}

/** The state rules issue for one invertebrate, or null when no list names it. */
export function invertStateIssue(inv: Invertebrate): InvertIssue | null {
  const legality = stateLegality(inv);
  if (!legality.reviewed) return null;
  const name = inv.common_name;
  const listed = legality.rows.filter((r) => r.status !== "none");
  if (listed.length === 0) return null;
  const sources = listed
    .flatMap((r) => r.sources)
    .filter((src, i, all) => all.findIndex((o) => o.url === src.url) === i);
  if (legality.banned.length === JURISDICTIONS.length) {
    return {
      code: "check_local_rules",
      severity: "critical",
      subject: name,
      reason: `${name} is banned in every Australian state and territory.`,
      fix: "Leave it out of the tank.",
      sources,
    };
  }
  const banned = legality.banned.length ? `Banned in ${listNames(legality.banned)}. ` : "";
  const checkFirst = listed.filter((r) => r.status !== "banned").map((r) => r.code);
  const check = checkFirst.length ? `Check first in ${listNames(checkFirst)}. ` : "";
  return {
    code: "check_local_rules",
    severity: legality.banned.length ? "caution" : "note",
    subject: name,
    reason: `${name}: ${banned}${check}${INVERT_IMPORT_NOTE}`.trim(),
    fix: "Check the rules for your state or territory before buying.",
    sources,
  };
}

const SEVERITY_ORDER: Record<InvertSeverity, number> = {
  critical: 0,
  caution: 1,
  note: 2,
};

export function litresOf(state: Pick<TankState, "length_cm" | "width_cm" | "height_cm">): number {
  return (state.length_cm * state.width_cm * state.height_cm) / 1000;
}

/** Fish big enough, or predatory enough, to treat a small invertebrate as food. */
function threatToInvert(fish: Species, invert: Invertebrate): boolean {
  if (invert.adult_size_cm > 6) return false;
  if (fish.predatory) return true;
  return fish.adult_size_cm >= invert.adult_size_cm * 2.5;
}

export function checkInvertebrates(state: TankState): InvertIssue[] {
  const rows = state.invertebrates ?? [];
  if (rows.length === 0) return [];

  const litres = litresOf(state);
  const issues: InvertIssue[] = [];

  for (const { invertebrate: inv, quantity } of rows) {
    const name = inv.common_name;

    if (litres < inv.min_tank_litres) {
      issues.push({
        code: "tank_too_small",
        severity: "critical",
        subject: name,
        reason: `${name} needs at least ${Math.round(inv.min_tank_litres)} L. This tank holds ${Math.round(litres)} L.`,
        fix: "Choose a bigger tank or leave this one out.",
      });
    }

    if (quantity < inv.min_group_size) {
      issues.push({
        code: "group_too_small",
        severity: "caution",
        subject: name,
        reason: `${name} does best in groups of ${inv.min_group_size} or more. You have ${quantity}.`,
        fix: `Raise the group to at least ${inv.min_group_size}.`,
      });
    }

    if (state.target_ph < inv.native_ph_min || state.target_ph > inv.native_ph_max) {
      issues.push({
        code: "ph_outside_range",
        severity: "caution",
        subject: name,
        reason: `Your planned pH of ${state.target_ph} sits outside the ${inv.native_ph_min} to ${inv.native_ph_max} range recorded for ${name}.`,
        fix: "Match your water to this species, or pick one that suits your water.",
      });
    }

    if (
      state.target_temp_c < inv.native_temp_min_c ||
      state.target_temp_c > inv.native_temp_max_c
    ) {
      issues.push({
        code: "temp_outside_range",
        severity: "caution",
        subject: name,
        reason: `Your planned ${state.target_temp_c} °C sits outside the ${inv.native_temp_min_c} to ${inv.native_temp_max_c} °C range recorded for ${name}.`,
        fix: "Change the temperature, or pick a species suited to it.",
      });
    }

    const hunters = state.species.filter((row) => threatToInvert(row.species, inv));
    if (hunters.length > 0) {
      issues.push({
        code: "eaten_by_fish",
        severity: "critical",
        subject: name,
        reason:
          inv.fish_risk_note ?? `${hunters[0].species.common_name} is big enough to eat ${name}.`,
        fix: `Drop ${name}, or drop the fish that will hunt it.`,
      });
    }

    if (inv.predatory) {
      const smallFish = state.species.filter(
        (row) => row.species.adult_size_cm <= inv.adult_size_cm,
      );
      const otherInverts = rows.filter((row) => row.invertebrate.id !== inv.id);
      if (smallFish.length > 0 || otherInverts.length > 0) {
        issues.push({
          code: "hunts_tank_mates",
          severity: "critical",
          subject: name,
          reason: inv.fish_risk_note ?? `${name} hunts smaller tank mates, usually at night.`,
          fix: `Keep ${name} on its own, or remove the tank mates it can catch.`,
        });
      }
    }

    const landFromNotes = Boolean(
      inv.care_notes && /land access|semi-terrestrial/i.test(inv.care_notes),
    );
    if (inv.needs_land || landFromNotes) {
      issues.push({
        code: "needs_land",
        severity: "critical",
        subject: name,
        reason: `${name} is semi-terrestrial. It will drown in a tank that is all water.`,
        fix: "Plan a land area it can climb out onto, plus a secure lid.",
      });
    }

    const stateIssue = invertStateIssue(inv);
    if (stateIssue) {
      issues.push(stateIssue);
    } else if (inv.legal_states_reviewed_on) {
      // Reviewed and on no list: nothing to flag.
    } else if (inv.legal_status === "prohibited") {
      issues.push({
        code: "check_local_rules",
        severity: "critical",
        subject: name,
        reason:
          inv.legal_note ?? `${name} is prohibited in parts of Australia. Local reference only.`,
        fix: "Leave it out unless your own state rules allow it.",
      });
    } else if (inv.legal_status === "permit_may_be_required") {
      issues.push({
        code: "check_local_rules",
        severity: "note",
        subject: name,
        reason:
          inv.legal_note ?? `${name} may need a licence where you live. Local reference only.`,
        fix: "Check your state fisheries rules before buying.",
      });
    }
  }

  return issues.sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
}

/** Total invertebrate bioload, reported beside the score, never inside it. */
export function invertebrateBioload(state: TankState): number {
  return (state.invertebrates ?? []).reduce(
    (sum, row) => sum + row.invertebrate.bioload_factor * row.quantity,
    0,
  );
}
