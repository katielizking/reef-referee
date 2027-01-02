import type { Species } from "./types";

/**
 * Australian state and territory rules for keeping a fish.
 *
 * Each species row carries `legal_by_state`: one entry for every jurisdiction
 * where a list we read names the fish, and `legal_states_reviewed_on`, the day
 * the lists were checked. A jurisdiction with no entry means none of the lists
 * below names the fish. That is not the same as "legal", so the copy says
 * "No listing found" and names the lists that were read.
 *
 * Sources and method: docs/legality/au-states-report.md.
 */

export type JurisdictionCode = "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "NT" | "ACT";

/** "AU" is the federal EPBC threatened species list. */
export type LegalityJurisdiction = JurisdictionCode | "AU";

export type StateLegalStatus = "banned" | "permit" | "protected_wild" | "check";

export interface StateLegalEntry {
  j: LegalityJurisdiction;
  status: StateLegalStatus;
  note: string;
  source_label: string;
  source_url: string;
  source_date: string;
}

export interface ListChecked {
  label: string;
  url: string;
  /** The list's own version or effective date, as it states it. */
  version: string;
}

export interface JurisdictionInfo {
  code: JurisdictionCode;
  name: string;
  /** Lists we read for this jurisdiction. Shown when a fish is on none of them. */
  lists: ListChecked[];
  /** A rule that applies to every fish here, whatever the lists say. */
  generalNote?: string;
}

/** The day every list below was read. */
export const AU_LISTS_CHECKED_ON = "2027-01-02";

export const JURISDICTIONS: JurisdictionInfo[] = [
  {
    code: "NSW",
    name: "New South Wales",
    lists: [
      {
        label: "NSW DPIRD, notifiable aquatic freshwater pests (prohibited matter)",
        url: "https://www.dpi.nsw.gov.au/__data/assets/pdf_file/0011/1302986/PUB21-2-Primefact-Notifiable-aquatic-freshwater-pests-in-NSW.pdf",
        version: "October 2023",
      },
      {
        label: "NSW DPIRD, threatened species under the Fisheries Management Act 1994",
        url: "https://www.dpi.nsw.gov.au/fishing/species-protection/fsc/final",
        version: "current list",
      },
    ],
  },
  {
    code: "VIC",
    name: "Victoria",
    lists: [
      {
        label: "Victorian Fisheries Authority, noxious aquatic species declaration",
        url: "https://vfa.vic.gov.au/__data/assets/pdf_file/0006/1178853/GG2025S744.pdf",
        version: "23 Dec 2025",
      },
      {
        label: "Flora and Fauna Guarantee Act 1988 Threatened List",
        url: "https://www.environment.vic.gov.au/__data/assets/pdf_file/0028/793801/FFG_Threatened_List_July_2026.pdf",
        version: "July 2026",
      },
    ],
  },
  {
    code: "QLD",
    name: "Queensland",
    lists: [
      {
        label: "Biosecurity Regulation 2016, noxious fish (prohibited and restricted matter)",
        url: "https://www.legislation.qld.gov.au/view/whole/pdf/asmade/sl-2026-0035",
        version: "in force 27 Apr 2026",
      },
      {
        label: "Queensland Government, protected fish you can keep",
        url: "https://www.qld.gov.au/environment/plants-animals/wildlife-permits/permit-types/keeping-native-animals/what-animals-can-i-keep/protected-fish-and-invertebrates",
        version: "updated 11 May 2026",
      },
    ],
  },
  {
    code: "WA",
    name: "Western Australia",
    lists: [
      {
        label: "WA DPIRD, noxious fish list",
        url: "https://www.dpird.wa.gov.au/siteassets/documents/biosecurity/animal/noxious_fish_list.pdf",
        version: "as at 12 Dec 2024",
      },
      {
        label: "WA DPIRD, importing and keeping live fish",
        url: "https://www.dpird.wa.gov.au/businesses/biosecurity/aquatic-biosecurity/importing-and-keeping-live-fish-translocation",
        version: "updated 2 Oct 2024",
      },
    ],
    generalNote:
      "WA lets people bring in fish on the national Live Import List. Anything else needs DPIRD's approval first.",
  },
  {
    code: "SA",
    name: "South Australia",
    lists: [
      {
        label: "PIRSA, noxious fish list",
        url: "https://pir.sa.gov.au/fishing-and-aquaculture/aquatic-pests-and-diseases/aquatic-pests/noxious-fish-list",
        version: "updated 11 Jun 2026",
      },
      {
        label: "Fisheries Management (General) Regulations 2017, protected species",
        url: "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/fisheries-management-general-regulations-2017/current/2017.226.auth.pdf",
        version: "version 20 Aug 2026",
      },
    ],
  },
  {
    code: "TAS",
    name: "Tasmania",
    lists: [
      {
        label: "Inland Fisheries Service, permissible imports list for aquarium fish",
        url: "https://www.ifs.tas.gov.au/media/publications/Inland_Fisheries_Service_-June_2026_Permissible_imports_list_freshwater_aquar.pdf",
        version: "V9.0 June 2026",
      },
      {
        label: "Inland Fisheries (Controlled Fish) Order 2015",
        url: "https://legislation.tas.gov.au/view/whole/html/inforce/current/sr-2015-104",
        version: "schedule amended 3 Apr 2019",
      },
    ],
    generalNote:
      "Tasmania only lets fish on its permitted list into the state, and only through a registered fish dealer.",
  },
  {
    code: "NT",
    name: "Northern Territory",
    lists: [
      {
        label: "Fisheries Regulations 1992, noxious fish",
        url: "https://legislation.nt.gov.au/api/sitecore/SubordinateLegislation/PDF?id=4120",
        version: "list inserted 2012",
      },
    ],
    generalNote: "Bringing any live fish into the NT needs a permit. Shops usually hold it.",
  },
  {
    code: "ACT",
    name: "Australian Capital Territory",
    lists: [
      {
        label: "ACT prohibited biosecurity matter declaration (NI2026-262)",
        url: "https://legislation.act.gov.au/DownloadFile/ni/2026-262/current/DOCX/2026-262.DOCX",
        version: "in force 5 Jun 2026",
      },
    ],
    generalNote: "Bringing live fish into the ACT needs a licence. Pet shops hold one.",
  },
];

export const STATUS_LABEL: Record<StateLegalStatus | "none", string> = {
  banned: "Banned",
  permit: "Permit needed",
  protected_wild: "Protected in the wild",
  check: "Check first",
  none: "No listing found",
};

export interface StateRow {
  code: JurisdictionCode;
  name: string;
  status: StateLegalStatus | "none";
  label: string;
  note: string | null;
  generalNote: string | null;
  sources: { label: string; url: string; version: string }[];
}

export interface StateLegality {
  /** False when nobody has checked the state lists for this species yet. */
  reviewed: boolean;
  reviewedOn: string | null;
  rows: StateRow[];
  /** The national EPBC listing, when there is one. */
  national: StateLegalEntry | null;
  /** One line for the "Keeping this species" cell. */
  headline: string;
  banned: JurisdictionCode[];
  permit: JurisdictionCode[];
  check: JurisdictionCode[];
}

const VALID_STATUS = new Set<StateLegalStatus>(["banned", "permit", "protected_wild", "check"]);

/** Reads the jsonb column defensively: rows saved before it existed have none. */
export function stateEntries(s: Pick<Species, "legal_by_state">): StateLegalEntry[] {
  const raw: unknown = s.legal_by_state;
  if (!Array.isArray(raw)) return [];
  return (raw as unknown[]).filter(
    (e): e is StateLegalEntry =>
      !!e &&
      typeof e === "object" &&
      typeof (e as StateLegalEntry).j === "string" &&
      VALID_STATUS.has((e as StateLegalEntry).status),
  );
}

function listNames(codes: JurisdictionCode[]): string {
  if (codes.length === 0) return "";
  if (codes.length === 1) return codes[0];
  return `${codes.slice(0, -1).join(", ")} and ${codes[codes.length - 1]}`;
}

export function stateLegality(
  s: Pick<Species, "legal_by_state" | "legal_states_reviewed_on">,
): StateLegality {
  const reviewedOn = s.legal_states_reviewed_on ?? null;
  const entries = stateEntries(s);
  const reviewed = Boolean(reviewedOn);

  const rows: StateRow[] = JURISDICTIONS.map((j) => {
    const entry = entries.find((e) => e.j === j.code);
    if (!reviewed) {
      return {
        code: j.code,
        name: j.name,
        status: "none",
        label: "Not checked yet",
        note: null,
        generalNote: j.generalNote ?? null,
        sources: j.lists,
      };
    }
    if (!entry) {
      return {
        code: j.code,
        name: j.name,
        status: "none",
        label: STATUS_LABEL.none,
        note: null,
        generalNote: j.generalNote ?? null,
        sources: j.lists,
      };
    }
    return {
      code: j.code,
      name: j.name,
      status: entry.status,
      label: STATUS_LABEL[entry.status],
      note: entry.note,
      generalNote: j.generalNote ?? null,
      sources: [{ label: entry.source_label, url: entry.source_url, version: entry.source_date }],
    };
  });

  const pick = (st: StateLegalStatus) => rows.filter((r) => r.status === st).map((r) => r.code);
  const banned = pick("banned");
  const permit = pick("permit");
  const check = pick("check");
  const protectedWild = pick("protected_wild");
  const national = entries.find((e) => e.j === "AU") ?? null;

  let headline: string;
  if (!reviewed) {
    headline = "State and territory lists not checked yet";
  } else if (banned.length === JURISDICTIONS.length) {
    headline = "Banned in every state and territory";
  } else {
    const parts: string[] = [];
    if (banned.length) parts.push(`banned in ${listNames(banned)}`);
    if (permit.length) parts.push(`permit needed in ${listNames(permit)}`);
    if (protectedWild.length) parts.push(`protected in the wild in ${listNames(protectedWild)}`);
    if (check.length) parts.push(`check first in ${listNames(check)}`);
    headline = parts.length
      ? parts.join("; ").replace(/^./, (c) => c.toUpperCase())
      : "Not on any state or territory banned or threatened list we checked";
  }

  return { reviewed, reviewedOn, rows, national, headline, banned, permit, check };
}

/** Shown next to "Add to my tank". Null when nothing needs flagging. */
export function stateAddWarning(s: Pick<Species, "legal_by_state" | "legal_states_reviewed_on">) {
  const l = stateLegality(s);
  if (!l.reviewed) return null;
  const notScored = "This does not affect the welfare score.";
  if (l.banned.length === JURISDICTIONS.length) {
    return `Banned in every Australian state and territory. ${notScored}`;
  }
  const parts: string[] = [];
  if (l.banned.length) parts.push(`Banned in ${listNames(l.banned)}.`);
  if (l.permit.length) parts.push(`Keeping it needs a permit in ${listNames(l.permit)}.`);
  if (!parts.length) return null;
  return `${parts.join(" ")} ${notScored}`;
}
