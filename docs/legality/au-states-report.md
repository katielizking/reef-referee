# Australian state and territory keeping rules (checked 2 Jan 2027)

Every listed species now shows, for each state and territory, whether a government list
names it, with the list and its date. Data: `supabase/seed/species_legality_states.sql`.
Evidence, one row per listing: `au-state-evidence.csv`. Display: `src/lib/au-legality.ts`.

This is a summary of public lists, not legal advice. The site says so on every page.

## What the statuses mean

- **Banned**: on a noxious, prohibited or controlled fish list. Keeping it is an offence
  (SA and the NT allow a ministerial or fisheries permit).
- **Permit needed**: a threatened species where taking or keeping it needs a permit.
- **Protected in the wild**: protected, but the rule we read only covers wild fish, or the
  state says captive-bred fish may be kept (Queensland "exempt animals").
- **Check first**: not on a state's permitted list (WA, Tasmania), or the listing is unclear.
- **No listing found**: none of the lists we read names the fish. This is not the same as
  "legal", and the site never says "legal".

## Results

- **Banned everywhere (5)**: walking catfish, giant snakehead, red-bellied piranha, knife
  livebearer, alligator gar. One exception: the NSW prohibited matter entry covers
  "Atractosteus spp. (all species except A. spatula)". We could not find why alligator gar is
  excluded, so NSW shows "Check first" for it.
- **Threatened natives**:
  - Southern pygmy perch: Endangered in NSW (permit), Vulnerable in Victoria (Murray-Darling
    lineage only), protected in SA, EPBC Vulnerable (Murray-Darling lineage only).
  - Purple-spotted gudgeon: Endangered in NSW, Critically Endangered in Victoria, protected
    in SA, EPBC Endangered (Murray-Darling population only).
  - Honey blue-eye: Endangered in Queensland (captive fish exempt) and EPBC Endangered.
    NSW delisted it on 30 Jul 1999.
  - Cairns rainbowfish: Endangered in Queensland since 1 Sep 2024 (captive fish exempt) and
    EPBC Endangered.
  - Murray River rainbowfish (Endangered) and empire gudgeon (Critically Endangered) in
    Victoria.
- **Tasmania** (permitted list, V9.0 June 2026): 204 of our fish are listed. Not listed:
  southern pygmy perch, purple-spotted gudgeon, firetail gudgeon, western carp gudgeon,
  Cairns rainbowfish, Indian glass barb, plus the 5 banned fish.
- **WA**: DPIRD treats the national Live Import List as the list of fish people may bring
  in. 16 exotic fish are not on it (including bristlenose, red zebra, kenyi, Endler's,
  celestial pearl danio, pea puffer, otocinclus, both stingrays), and 21 natives need
  DPIRD approval to bring in. These show "Check first", not "Banned".
- **NT and ACT**: bringing any live fish in needs a permit or licence. Shown as a general
  note on every fish.
- **Federal import list**: the DAFF freshwater list is still the version effective
  17 May 2024. 173 of our fish are on it. The seed resets the federal columns for all 215
  rows from it (natives as `native`, the 5 banned fish as `prohibited`).

## Sources

| Where | List | Version |
|---|---|---|
| Federal | DAFF permitted live freshwater ornamental fish list | effective 17 May 2024 |
| Federal | EPBC Act list of threatened species, compilation 224 | 12 Dec 2026 |
| NSW | DPIRD Primefact PUB21/2, notifiable aquatic freshwater pests | Oct 2023 |
| NSW | DPIRD threatened species list (Fisheries Management Act 1994) | current |
| VIC | Noxious aquatic species declaration, Gazette S744 | 23 Dec 2025 |
| VIC | FFG Act Threatened List | July 2026 |
| QLD | Biosecurity Regulation 2016 sch 1 pt 6, as amended by SL 2026 No 35 | 27 Apr 2026 |
| QLD | Protected fish and invertebrates you can keep | updated 11 May 2026 |
| WA | DPIRD noxious fish list (FRMR 1995 sch 5 extract) | 12 Dec 2024 |
| WA | DPIRD high-risk non-endemic fish list | undated |
| WA | DPIRD importing and keeping live fish | updated 2 Oct 2024 |
| SA | PIRSA noxious fish list | updated 11 Jun 2026 |
| SA | Fisheries Management (General) Regulations 2017 sch 5 | 20 Aug 2026 |
| TAS | IFS permissible imports list, freshwater aquarium fish | V9.0 June 2026 |
| TAS | Inland Fisheries (Controlled Fish) Order 2015 | sch amended 3 Apr 2019 |
| NT | Fisheries Regulations 1992 noxious fish | list from 2012 |
| ACT | Biosecurity declaration NI2026-262 | in force 5 Jun 2026 |

Links are in the seed and in `src/lib/au-legality.ts`.

## What we could not confirm

- Whether aquarium-bred stock of the NSW, Victorian and SA threatened natives is exempt from
  the permit rules. The site says so on each entry.
- The current consolidated text of the Queensland and NT noxious schedules. Both were read
  from the amending instruments, which match the agencies' own pages.
- The full current WA regulations (the DPIRD extract is dated 12 Dec 2024) and the exact
  wording of r. 176.
- Why NSW excludes alligator gar from its Atractosteus entry.
- The NSW consolidated Act and most PDFs could not be downloaded from here; they were read
  through a page reader, sometimes from a stored copy.
- Synonym matches worth a second look: gold ring danio and yoyo loach on the Tasmanian list;
  Crossocheilus oblongus, Botia lohachata, Bedotia geayi, Boehlkea fredcochui and
  Andinoacara pulcher on the federal list.

## Not covered yet

- Invertebrates (`public.invertebrates`): red swamp crayfish, Cambarellus, redclaw and apple
  snails (Pomacea) are the obvious ones to check next.
- Hidden species (kabia and Leggett's rainbowfish).
