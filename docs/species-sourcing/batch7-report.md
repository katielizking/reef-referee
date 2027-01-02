# Species sourcing batch 7

Reviewed 2 January 2027. SQL in `supabase/seed/species_sourcing_batch7.sql`.

After this batch 215 species are listed and 2 are hidden. No listed species is left without a care source label, though many of the newer ones are low confidence.

## Hidden, not deleted

A new `hidden` column keeps a species out of the species list, search, tank planner suggestions, tank size pages, related fish and the sitemap. The row stays, so saved plans that include it still load, and its page still opens with a note that it is no longer listed and a noindex tag. To undo, set `hidden` back to false.

- **Leggett's rainbowfish (Glossolepis leggetti):** not kept in the hobby, so there is no aquarium care data.
- **Kabia rainbowfish (Glossolepis kabia):** only wild habitat readings exist (ANGFA, an Australian import proposal). It is not on Australia's permitted import list.

## Listed under the name shops use

The old common names stay searchable through the "also sold as" line on each page.

- **Cochu's blue tetra:** the shop name stays. Aquarium Glaser found the fish sold under Boehlkea fredcochui for decades is Knodus borki, so the scientific name changes. Care follows Glaser's Knodus borki figures: 5 cm with tail, 22 to 26 °C, a group of at least 10, peaceful and very active. Glaser gives no pH, so the existing 6 to 7.5 stays. Low confidence.
- **Emperor peacock cichlid becomes assorted peacock cichlid (Aulonocara sp.):** true Aulonocara nyassae is known from one museum specimen and has never been traded (FishBase). Australian shops sell mixed and hybrid peacocks as "assorted peacock". Care uses the Seriously Fish figures for the peacock cichlid (Aulonocara stuartgranti): 23 to 29 °C, pH 7.5 to 9, at least 280 L and 120 cm of tank, a group of 3, semi-aggressive. The existing 15 cm adult size stays because hybrids can exceed 14 cm. Low confidence. The old address `/species/emperor-peacock-cichlid` redirects to `/species/assorted-peacock-cichlid`.
- **Mamberamo rainbowfish becomes red-eyed tiger rainbowfish (Glossolepis multisquamata):** ANGFA says the Mamberamo fish are bred and sold in Australia under that name. Adult size rises to 14 cm (ANGFA maximum). Water is 26 to 30 °C and pH 6.2 to 6.8 from FishBase, whose temperature cites the Mergus Aquarium Atlas. Those 1985 figures may describe Sepik stock now called G. kabia, hence low confidence. The old address `/species/mamberamo-rainbowfish` redirects to `/species/red-eyed-tiger-rainbowfish`.

## Sources

- Aquarium Glaser, Knodus borki: https://www.aquariumglaser.de/en/fisharchive/knodus-borki-previously-incorrectly-identified-as-boehlkea-fredcochui/
- FishBase, Aulonocara nyassae: https://www.fishbase.se/summary/Aulonocara-nyassae.html
- Seriously Fish, Aulonocara stuartgranti: https://www.seriouslyfish.com/species/aulonocara-stuartgranti/
- ANGFA, Glossolepis multisquamata: https://rainbowfish.angfa.org.au/rainbowfish_species/glossolepis/glossolepis_multisquamata.html
- FishBase, Glossolepis multisquamata: https://www.fishbase.org/summary/SpeciesSummary.php?id=25619
- ANGFA, Glossolepis kabia: https://rainbowfish.angfa.org.au/rainbowfish_species/glossolepis/glossolepis_kabia.html

## Order of release

Publish the code first, then run the SQL. Published code with the old data changes nothing. Run the other way round, the two old addresses stop working and the hidden fish stay listed until the code is published.
