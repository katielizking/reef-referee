# Species sourcing, batch 4 (1 Jan 2027)

Covers the 67 species ranked below the top 150. Seven of them were already sourced in batch 1. This batch sources 50 more from Seriously Fish and holds 10 back. With it, 204 of the 217 species carry a cited care source, and 13 are left.

Values are in `supabase/seed/species_sourcing_batch4.sql` and every species is in `batch4-evidence.csv`.

## Second source

FishBase was read for every species as a cross-check. FishBase mostly gives wild habitat ranges, so it's used to catch errors, not to set values.

- **Temperature:** FishBase overlaps Seriously Fish for 45 of 46 species that both cover.
- **pH:** overlaps for 36 of 37.
- **Size:** within 30% for 34 of 48. Most gaps are dwarf cichlids, where Seriously Fish gives a larger figure than FishBase. Sizes are only ever raised, so those stored values don't change.
- **Caught errors:**
  - Agassiz's dwarf cichlid: Seriously Fish's quick facts show pH 3 to 4, which looks like a typo. FishBase gives 5 to 7, matching FishTankr, so pH is left as it is.
  - Keyhole cichlid: Seriously Fish says 11 cm, FishBase 7.1 cm, so size isn't raised.

## Biggest corrections

- **Giant danio:** 22 to 28 °C becomes 18 to 25 °C (Seriously Fish and FishBase agree); group 6 to 8; tank 120 L to 243 L.
- **Purple-spotted gudgeon:** 20 to 28 °C becomes 16 to 24 °C; aggressive becomes semi-aggressive (Seriously Fish: territorial, not boisterous).
- **Croaking gourami:** adult size 4.1 cm to 7 cm.
- **Bucktooth tetra:** group 10 to 12, tank 125 L to 243 L.
- **Fly-specked hardyhead:** pH 6.5 to 8 becomes 6 to 6.5 (both sources agree).
- **Big fish:** red-bellied piranha 400 L to 1296 L, both stingrays 1000 L to 1620 L, walking catfish 500 L to 2268 L, giant snakehead 100 cm to 130 cm.
- **Batch 1 species ranked below 150:** tank volume raised to the published figure where it was lower, for example banded leporinus to 756 L, banded archerfish to 432 L and delicate blue-eye to 68 L.

## Behaviour flags

- **Fin-nipping flag on:** dawn tetra, purple emperor tetra, marbled headstander. **Off:** blue tetra.
- **Predator flag on:** moonlight gourami, banded leporinus, both stingrays (Seriously Fish says they eat smaller tankmates).
- **Temperament:** knife livebearer becomes semi-aggressive (Seriously Fish: can be aggressive, especially to its own kind); Agassiz's dwarf cichlid becomes peaceful.
- **Kept:** giant danio, golden dwarf cichlid, ocellated kribensis, sawbwa barb, keyhole cichlid, lyretail checkerboard cichlid, Nicaragua cichlid, peaceful betta. The source mentions breeding territories or male rivalry only.

## Held back (10)

- **Seven rainbowfish and the honey blue-eye:** Bulolo, Cairns, highland, kabia, Leggett's, Lorentz's and Mamberamo rainbowfish have no Seriously Fish profile, even though FishTankr links Seriously Fish addresses for them (those pages don't exist). FishBase and ANGFA give wild habitat figures only. ANGFA says Leggett's rainbowfish isn't in the aquarium hobby.
- **Western carp gudgeon:** no Seriously Fish profile; FishBase gives no pH.
- **Emperor peacock cichlid:** needs a name decision. FishBase says true Aulonocara nyassae is known from a single museum specimen, so the fish sold under this name are other peacocks or hybrids.

## Other things found

- **Walking catfish** is a pest where introduced (Seriously Fish and FishBase). Worth checking for the Australian legality work, along with the piranha, stingrays and snakehead.
- **Banded archerfish** does best in brackish water (Seriously Fish); FishTankr has no brackish note.
- **Group wording the sources don't support:** flying fox (Seriously Fish: keep singly), Nicaragua cichlid (a mated pair), peaceful betta (best in a pair), striped goby cichlid (singly or a pair).
- **Name notes:** flying fox is now spelled Epalzeorhynchos kalopterum; the Cairns rainbowfish is Cairnsichthys rhombosomoides (FishTankr's Seriously Fish link misspells it); Mamberamo rainbowfish sold from the Sepik are usually Glossolepis kabia (ANGFA).

## Follow-up: batch 5

Batches 2 and 4 skipped rows already marked medium or high confidence, to avoid overwriting reviewed data. After batch 4 went live, a check of the croaking gourami page showed it still at 4.1 cm: those labels came from an earlier, unaudited pass on 20 Sep 2026. Of the 81 rows skipped this way, 66 already matched Seriously Fish. `species_sourcing_batch5.sql` updates the other 15 with the same rules: bleeding heart tetra, spotted blue-eye, red-chin panchax, six-barred panchax, croaking gourami, three-lined pencilfish, bucktooth tetra, Cuming's barb, dawn tetra, dwarf tiger barb, greater scissortail rasbora, lyretail checkerboard cichlid, redbreast acara and both stingrays.
