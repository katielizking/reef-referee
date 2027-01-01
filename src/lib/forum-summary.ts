import { buildChecklist } from "@/components/PreStockChecklist";
import type { Scorecard } from "./scoring";
import { absoluteUrl } from "./site";
import { waterLitres } from "./tank-shape";
import type { Filter, TankState } from "./types";
import { displayLength, lengthLabel, litresToGallons, type UnitSystem } from "./units";

/** How many checklist items go into a forum post. More than this and nobody reads it. */
export const FORUM_ISSUE_LIMIT = 3;

function verdictLabel(scorecard: Scorecard): string {
  if (scorecard.overall === null) return "not scored yet";
  if (scorecard.overall < 45) return "do not stock as planned";
  if (scorecard.overall < 75 || scorecard.capReason) return "needs changes";
  return "looking good so far";
}

function volumeText(litres: number): string {
  return `${Math.round(litres)} L (${Math.round(litresToGallons(litres))} US gal)`;
}

function sizeText(state: TankState, units: UnitSystem): string {
  const dims = [state.length_cm, state.width_cm, state.height_cm]
    .map((cm) => displayLength(cm, units))
    .join(" x ");
  return `${dims} ${lengthLabel(units)}`;
}

function filterText(state: TankState): string {
  const names = [state.filter, ...(state.extra_filters ?? []).map((slot) => slot.filter)]
    .filter((f): f is Filter => f !== null)
    .map((f) => f.name);
  return names.length > 0 ? names.join(" + ") : "none chosen yet";
}

/**
 * A short plain-text verdict for an "is my stocking ok?" forum post. It carries the
 * plan, the score with its parts and the top issues with their reasons, so readers
 * can judge the plan without opening the link. Plain text only: forums strip styling.
 */
export function forumSummary(
  scorecard: Scorecard,
  state: TankState,
  options: { url?: string; units?: UnitSystem } = {},
): string {
  const units = options.units ?? "metric";
  const lines: string[] = [];
  const name = state.name.trim() || "My tank";

  const volume = volumeText(waterLitres(state));
  const fish = state.species.map(
    (row) => `${row.quantity} x ${row.species.common_name} (${row.species.scientific_name})`,
  );
  const inverts = (state.invertebrates ?? []).map(
    (row) => `${row.quantity} x ${row.invertebrate.common_name}`,
  );

  lines.push(`Stocking plan: ${name}`);
  lines.push(`Tank: ${volume}, ${sizeText(state, units)}. Filter: ${filterText(state)}.`);
  lines.push(`Water target: pH ${state.target_ph}, ${state.target_temp_c} °C`);
  if (fish.length > 0) lines.push(`Fish: ${fish.join(", ")}`);
  if (inverts.length > 0) lines.push(`Invertebrates: ${inverts.join(", ")}`);

  lines.push("");
  if (scorecard.overall === null) {
    lines.push("FishTankr welfare score: not scored yet (no fish added).");
  } else {
    lines.push(`FishTankr welfare score: ${scorecard.overall}/100, ${verdictLabel(scorecard)}`);
    const { compatibility, space, water } = scorecard;
    lines.push(
      `Tank mates ${compatibility.score}, swimming room ${space.score}, water ${water.score}`,
    );
    if (scorecard.capReason) lines.push(scorecard.capReason);
  }

  const items = buildChecklist(scorecard, state);
  const top = [
    ...items.filter((i) => i.severity === "must-fix"),
    ...items.filter((i) => i.severity === "worth-look"),
  ].slice(0, FORUM_ISSUE_LIMIT);

  if (top.length > 0) {
    lines.push("");
    lines.push("Top issues:");
    top.forEach((item) => lines.push(`- ${item.title}: ${item.why}`));
  } else if (scorecard.overall !== null) {
    lines.push("Nothing flagged. Keep testing the water and watching the fish.");
  }

  lines.push("");
  lines.push("The score assumes a cycled tank and does not include waste load.");
  const link = options.url
    ? `Full plan: ${options.url}`
    : `Checked with FishTankr: ${absoluteUrl("/calculator")}`;
  lines.push(link);

  return lines.join("\n");
}
