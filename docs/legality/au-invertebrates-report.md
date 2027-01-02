# Australian state and territory rules for invertebrates (checked 2 Jan 2027)

The 31 shrimp, snails, crayfish and crabs in `public.invertebrates` now carry the same
`legal_by_state` data as fish. Data: `supabase/seed/invertebrate_legality_states.sql`.
Evidence, one row per listing: `au-invertebrate-evidence.csv`. Display: the calculator's
invertebrate checks (`src/lib/invert-check.ts`), with links to each list.

This is a summary of public lists, not legal advice.

## Results

- **Federal**: none of the 31 is on the EPBC Live Import List (compilation of 3 Nov 2026).
  Part 1 has no freshwater crustaceans or snails, and DAFF says aquatic invertebrates may not
  be imported as pets. So anything sold in Australia is locally bred. The checks say so.
- **Red swamp crayfish**: banned in all 8 states and territories.
- **Other crayfish**:
  - Electric blue crayfish and Cajun dwarf crayfish: banned in SA (genus entries).
  - CPO dwarf orange crayfish: banned in WA and SA.
  - Redclaw: banned in Victoria, SA and Tasmania. NSW needs a permit to bring it in from another
    state. WA advises against keeping it outside licensed aquaculture.
  - Marron: banned in Victoria and Tasmania. NSW needs a permit to bring it in. Native to
    south-west WA, where wild take needs a licence.
  - Common yabby: banned in Tasmania (all Cherax). WA needs approval to bring it in or move it.
- **Shrimp, snails and crabs**: no state bans any of ours. WA and Tasmania show "Check first"
  for all of them, because neither lets them into the state without approval (Tasmania's
  permitted list allows no aquarium invertebrates except black worms).
- **Apple snails**: NSW, Queensland and WA ban _Pomacea canaliculata_, and NSW and WA also
  ban _P. maculata_. Our _P. diffusa_ and _P. bridgesii_ are not listed, but the trade mixes
  these up, so the names matter.
- **National pest list (EEPL, Nov 2020)** names assassin snails (_Anentome_) and red swamp
  crayfish. It sets surveillance priorities, not offences, so it is not shown as a ban.
- **Threatened**: none of ours is listed. The Critically Endangered hairy marron is
  _Cherax tenuimanus_, a different species from our _C. cainii_.
- **ACT and NT**: their Fisheries Acts count crustaceans and molluscs as fish, so bringing any
  of these in needs a licence or permit, as the general notes say.

## Sources

- NSW: DPIRD Primefact PUB21/3 (Oct 2023); DPIRD live import permit page
- VIC: noxious aquatic species declaration, Gazette S744 (23 Dec 2025)
- QLD: Biosecurity Regulation 2016 sch 1 pt 6, as amended by SL 2026 No 35 (27 Apr 2026)
- WA: DPIRD noxious fish list (12 Dec 2024); translocation page (2 Oct 2024); redclaw fact
  sheet (Sept 2020); marron licence guide (Nov 2026)
- SA: PIRSA noxious fish list (updated 11 Jun 2026)
- TAS: IFS permissible imports list V9.0 (June 2026); Controlled Fish Order 2015
- NT: Fisheries Regulations 1992 noxious species (2012)
- ACT: declaration NI2026-262 (5 Jun 2026)
- Federal: EPBC Live Import List (3 Nov 2026 compilation); EPBC threatened list (12 Dec 2026)

## What we could not confirm

- Whether people in Tasmania may keep invertebrates already in the state.
- Whether yabbies may be kept in aquariums west of WA's Albany Highway, which covers most of Perth.
- The NSW Act itself (read from DPIRD summaries) and the date the 2025 NSW amendment began.
- Part 2 of the Live Import List in full, and the date of SA's gazetted declaration.
- Whether the four semi-terrestrial crabs count as aquatic under each fisheries Act.

## How it runs

The live `invertebrates` table was made in Lovable, not by a repo migration, so the seed
matches rows by scientific name. It should report `UPDATE 31`.
