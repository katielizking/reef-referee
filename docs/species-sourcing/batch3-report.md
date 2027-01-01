# Species sourcing, batch 3 (1 Jan 2027)

Fixes the four problems found in batch 2: the southern pygmy perch temperature, temperament and behaviour flags that disagree with the care source, the 13 species held back, and the tank length rule. Data changes are in `supabase/seed/species_sourcing_batch3.sql`; the code changes are in this pull request.

## Southern pygmy perch

- **Temperature:** 10 to 30 °C becomes 10 to 21 °C. ANGFA says pygmy perches get stressed in warm water and may die at 29 °C, and records captive spawning between 10.5 and 21 °C. Neither ANGFA nor Native Fish Australia gives a wider keeping range, so the page now follows the captive range.
- **pH:** 7 to 7.5, from ANGFA.
- **Size:** 8.5 cm, from Native Fish Australia.
- **Temperament:** semi-aggressive becomes peaceful (ANGFA; Native Fish Australia notes males are territorial when breeding).
- **Worth knowing:** NSW DPI lists the species as endangered in NSW, which matters for the Australian legality work.

## Temperament and behaviour flags

Changed, because the care source clearly disagrees:

- **Dwarf gourami:** peaceful becomes semi-aggressive. Seriously Fish calls males territorial and sometimes very aggressive.
- **Dwarf spotted danio:** semi-aggressive becomes peaceful, and the fin-nipping flag comes off. Seriously Fish calls it very peaceful and timid.
- **Silver tip tetra, black skirt tetra:** semi-aggressive becomes peaceful. Seriously Fish calls both peaceful.
- **Blue acara:** semi-aggressive becomes peaceful (Seriously Fish: peaceful for a cichlid its size).
- **Six-barred panchax:** semi-aggressive becomes peaceful (Seriously Fish: peaceful with other species).
- **Fin-nipping flag off:** threadfin rainbowfish, black kuhli loach, African butterflyfish. Seriously Fish says they don't nip.
- **Fin-nipping flag on:** yoyo loach. Seriously Fish warns it nips slow, long-finned fish.
- **Predator flag on:** silver dollar and striped glass catfish (Seriously Fish: will eat small fish), spiny eel (Aquarium Glaser and Maidenhead Aquatics: adults take small fish at night).

Kept as they are, because the source describes the same risk the current label covers:

- **Semi-aggressive kept:** yellow lab, peacock cichlid, three-spot gourami, blunthead cichlid, elephant nose, wrestling halfbeak, sulphur-headed hap. Each is described as territorial or quarrelsome with its own kind, or "peaceful for a mbuna".
- **Peaceful kept:** bristlenose pleco, sailfin molly, emperor tetra, peacock gudgeon, striped kribensis, dwarf chain loach, Macmaster's dwarf cichlid. The source mentions male rivalry or breeding territories only, or gives conflicting reports.

## The 13 species held back

Names follow the fish actually sold where Seriously Fish says so. The common names and page addresses don't change.

- **Siamese algae eater:** now Crossocheilus langei. Seriously Fish says C. oblongus is almost certainly not the traded fish. Group 6 or more, 304 L, 20 to 26 °C, pH 6 to 7.5.
- **Kuhli loach:** now Pangio semicincta, which Seriously Fish says most aquarium kuhlis are. 10 cm, 21 to 26 °C, pH 3.5 to 7.
- **Yoyo loach:** now Botia almorhae; Seriously Fish treats B. lohachata as uncertain. 16 cm, 243 L, 19 to 27.5 °C.
- **Twig catfish:** now Farlowella vittata. F. acus is a threatened Venezuelan lake fish; the trade fish is F. vittata. 24 to 27 °C, pH 6 to 7.
- **Otocinclus:** now Otocinclus macrospilus, which Seriously Fish says is probably the oto most often sold and is often labelled O. vittatus. Group 6, 21 to 26 °C, pH 5.5 to 7.5.
- **Madagascar rainbowfish:** now Bedotia madagascariensis (Seriously Fish: fish sold as B. geayi usually are). Size 10 cm, group 8, 108 L. Its water range is one month of wild readings, so water stays as it is, at low confidence.
- **Royal whiptail catfish:** now Sturisomatichthys aureus, its current name. 20 cm, 24 to 28 °C, pH 6 to 7.5, from FishBase and Aquarium Glaser, low confidence.
- **Spiny eel:** 23 to 27 °C, pH 6.5 to 7.5, predator flag on, from Aquarium Glaser and Maidenhead Aquatics, low confidence.
- **Black-banded rainbowfish:** 20 to 30 °C, pH 5.5 to 8, from Maidenhead Aquatics, low confidence. ANGFA gives wild ranges only.
- **Southern pygmy perch:** see above.

Still not sourced:

- **Cochu's blue tetra:** needs a name decision. Aquarium Glaser says the fish sold under this name for decades is really Knodus borki, and true Boehlkea fredcochui is rarely traded. Renaming it would change its care figures.
- **Firetail gudgeon, crimson-spotted rainbowfish:** only wild habitat ranges exist, and no source gives aquarium water figures. Sizes are confirmed (5.5 cm and 12 cm). Planet Catfish, which might help with the catfish, blocks automated reading.

## Tank length rule

The tank length each species needs was worked out as 4 times its adult size (6 for active swimmers). For small schooling fish that came out at about half the tank base Seriously Fish recommends: 30 cm for a zebra danio against 90 cm.

- **New column:** `min_tank_length_cm`, filled with the published base length for 147 species (118 from batch 2 and the held species, 29 from batch 1).
- **New rule:** the calculator, species pages, species list and tank size pages use the larger of the published length and the old rule. Species with no published length keep the old rule.
- **Effect on the tank size pages,** for the 127 species checked in batch 2 and 3: the 20 litre page is unchanged (volume already rules most fish out), the 40 litre page goes from 11 to 9 fish, 60 litres from 45 to 39, and 90 litres from 79 to 56.
- **Caveat:** some published bases are for one fish or a pair, not a group (rainbow shark, betta, the dwarf cichlids), so groups still need more room.
- **Betta guide:** now says at least 45 cm of tank length, matching Seriously Fish's base for one male.

## Group wording

Territorial fish that aren't shoaling fish (semi-aggressive and not schooling, like the rainbow shark) showed "Can be kept singly" in the group row while the conflicts section said to keep one or a group of at least 4. The group row now gives the same advice as the conflicts section and the calculator.
