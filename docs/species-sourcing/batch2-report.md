# Species sourcing, batch 2 (1 Jan 2027)

This is the second batch of the care sourcing pass (roadmap item 2.1, plan items D1 and D2). It ranks every species by demand, then backs the top 150 with a published care source.

## Where the top 150 stand

- **Ranked:** all 217 live species, in `ranking.csv`. The signals are in `ranking-sources.csv`.
- **Batch 1 (already live):** 23 of the top 150 were sourced earlier today and are left alone.
- **Batch 2 (this change):** 114 species get Seriously Fish figures in `supabase/seed/species_sourcing_batch2.sql`.
- **Held for a manual check:** 13 species, listed below. Their only sources were fallback references, or a profile for a related species.

So 137 of the top 150 would carry a cited source once batch 2 runs on the live database.

## How the ranking works

Search and failed-search data weren't available yet (search logging went live today), so demand is a proxy:

- **Popularity lists:** 9 "most popular" or "best beginner" lists, three of them Australian. A named species scores 1; a group entry such as "corydoras" scores 0.5 for each member.
- **Australian shop stock:** one point for each of 3 Australian shops whose online stock list has the species (a fourth gave weak mentions only).
- **FishTankr's own pages:** plus 2 for the 9 species used on the tank idea pages.

Ties are broken by list weight, then by shop stock, then alphabetically. The cut at 150 falls inside a tie of rainbowfish with one signal each, so Australian rainbowfish is in and seven other rainbowfish are just out. Rank this again once a month of failed-search data is in.

## How values were set

- **Current values** were read from each live species page (the live database can't be reached from this environment, and the migrations no longer match it: they rebuild 195 rows, not 217).
- **Source:** the Seriously Fish profile for the same species, fetched 31 Dec 2026 to 1 Jan 2027.
- **Rules, as in batch 1:**
  - pH and temperature are set to the profile's figures.
  - Adult size is raised only where the published standard length is larger. Smaller published lengths are left alone, because standard length leaves out the tail.
  - Minimum group size is raised only where the profile states a higher number.
  - Minimum tank volume isn't changed in the main file.
  - The update skips any row already reviewed at medium or high confidence.
- **Confidence:** medium, the same as batch 1.
- `batch2-evidence.csv` has every species: current value, source value and new value, side by side.

## Optional tank size file

`species_sourcing_batch2_tank_sizes.sql` raises `min_tank_litres` for 24 species to the volume Seriously Fish gives for its recommended tank base. Batch 1 didn't touch volume, so this is a separate decision. The biggest jumps are the rainbow and redtail black sharks, the scissortail rasbora, the kissing gourami and the frontosa.

## Biggest corrections

### Group size raised

- **neon-tetra** (rank 3): group 6 → 8
- **zebra-danio** (rank 6): group 6 → 8
- **white-cloud-mountain-minnow** (rank 15): group 6 → 10
- **honey-gourami** (rank 20): group 1 → 4
- **rosy-barb** (rank 23): group 6 → 8
- **rummynose-tetra** (rank 28): group 8 → 10
- **panda-corydoras** (rank 33): group 5 → 6
- **lemon-tetra** (rank 39): group 6 → 8
- **serpae-tetra** (rank 40): group 6 → 12
- **sparkling-gourami** (rank 41): group 1 → 2
- **ember-tetra** (rank 52): group 6 → 8
- **sterba-s-corydoras** (rank 53): group 5 → 6
- **bleeding-heart-tetra** (rank 54): group 6 → 8
- **frontosa** (rank 58): group 4 → 5
- **japanese-medaka** (rank 77): group 6 → 8
- **spotted-blue-eye** (rank 78): group 6 → 8
- **blunthead-cichlid** (rank 94): group 8 → 15
- **pictus-catfish** (rank 98): group 3 → 6
- **elephant-nose** (rank 103): group 1 → 5
- **pearl-danio** (rank 105): group 6 → 8
- **five-banded-barb** (rank 128): group 6 → 8
- **gold-barb** (rank 131): group 6 → 8
- **marbled-hatchetfish** (rank 134): group 6 → 10
- **red-chin-panchax** (rank 138): group 3 → 6
- **six-barred-panchax** (rank 141): group 2 → 6
- **ticto-barb** (rank 147): group 6 → 8

### Adult size raised

- **guppy** (rank 2): adult size 5 → 6 cm
- **honey-gourami** (rank 20): adult size 5 → 5.5 cm
- **rosy-barb** (rank 23): adult size 6 → 10 cm
- **dwarf-gourami** (rank 31): adult size 8 → 8.8 cm
- **peppered-corydoras** (rank 34): adult size 6 → 7 cm
- **red-rainbowfish** (rank 47): adult size 14 → 15 cm
- **eastern-rainbowfish** (rank 70): adult size 13 → 15 cm
- **kenyi-cichlid** (rank 71): adult size 12 → 15 cm
- **peacock-gudgeon** (rank 75): adult size 7 → 7.5 cm
- **red-zebra-cichlid** (rank 76): adult size 11 → 13.5 cm
- **pacific-blue-eye** (rank 82): adult size 5 → 7 cm
- **three-spot-gourami** (rank 83): adult size 12 → 15 cm
- **silver-tip-tetra** (rank 93): adult size 4 → 5 cm
- **upside-down-catfish** (rank 99): adult size 8 → 10 cm
- **scissortail-rasbora** (rank 106): adult size 10 → 15 cm
- **empire-gudgeon** (rank 115): adult size 10 → 12 cm
- **five-banded-barb** (rank 128): adult size 5 → 5.5 cm
- **gold-barb** (rank 131): adult size 7 → 7.5 cm
- **pristella-tetra** (rank 137): adult size 4 → 4.5 cm
- **ticto-barb** (rank 147): adult size 6 → 6.5 cm

### Temperature moved by 3 °C or more

- **guppy** (rank 2): 22–28 °C → 17–28 °C
- **swordtail** (rank 10): 22–28 °C → 16–28 °C
- **glass-catfish** (rank 21): 23–27 °C → 20–26 °C
- **rainbow-shark** (rank 32): 24–27 °C → 20–26 °C
- **peppered-corydoras** (rank 34): 18–24 °C → 22–26 °C
- **sailfin-molly** (rank 35): 24–28 °C → 21–26 °C
- **lemon-tetra** (rank 39): 23–28 °C → 20–28 °C
- **redtail-black-shark** (rank 43): 24–27 °C → 20–26 °C
- **ember-tetra** (rank 52): 23–29 °C → 20–28 °C
- **paradise-fish** (rank 74): 16–26 °C → 10–22 °C
- **japanese-medaka** (rank 77): 15–28 °C → 16–22 °C
- **dwarf-chain-loach** (rank 80): 24–28 °C → 20–30 °C
- **pearl-danio** (rank 105): 20–26 °C → 16–25 °C
- **empire-gudgeon** (rank 115): 22–30 °C → 20–35 °C
- **marbled-hatchetfish** (rank 134): 24–28 °C → 20–28 °C
- **silver-hatchetfish** (rank 140): 24–28 °C → 20–28 °C

### pH moved by 1 or more

- **neon-tetra** (rank 3): pH 5–7 → 4–7.5
- **tiger-barb** (rank 8): pH 6–7.5 → 5–8
- **harlequin-rasbora** (rank 14): pH 6–7.5 → 5–7.5
- **glass-catfish** (rank 21): pH 6–7 → 4–7
- **sparkling-gourami** (rank 41): pH 6–7.5 → 5–7.5
- **black-ruby-barb** (rank 55): pH 6–6.5 → 5.5–7.5
- **eastern-rainbowfish** (rank 70): pH 6–8.5 → 5–8
- **scissortail-rasbora** (rank 106): pH 6–7.5 → 5–8
- **empire-gudgeon** (rank 115): pH 6.5–8 → 5–9.1
- **marbled-hatchetfish** (rank 134): pH 5.5–7 → 4–7
- **silver-hatchetfish** (rank 140): pH 6–7.5 → 5–7.5

## Flagged, not changed

These disagree with the source but are left for a separate change, because they alter how the calculator scores mixes (predator flags are roadmap item 2.4).

### Temperament, fin-nipping and predation flags (not changed)

- **bristlenose-pleco** (rank 11): page says Peaceful; source says relatively peaceful but territorial
- **silver-dollar** (rank 29): source says it eats small fish or shrimp; not flagged predatory
- **dwarf-gourami** (rank 31): page says Peaceful; source says territorial, shy; males can be very aggressive
- **sailfin-molly** (rank 35): page says Peaceful; source says males aggressive to each other; may pick on smaller fish as it matures
- **emperor-tetra** (rank 36): page says Peaceful; source says peaceful, lively; males territorial with each other
- **threadfin-rainbowfish** (rank 48): page flags fin nipping; source says no
- **yellow-lab-cichlid** (rank 51): page says Semi aggressive; source says relatively peaceful for a mbuna
- **peacock-cichlid** (rank 59): page says Semi aggressive; source says relatively peaceful; males aggressive to similar-coloured fish
- **dwarf-spotted-danio** (rank 64): page says Semi aggressive; source says very peaceful but timid
- **peacock-gudgeon** (rank 75): page says Peaceful; source says slightly territorial; suits small peaceful tankmates
- **black-kuhli-loach** (rank 79): page flags fin nipping; source says no
- **dwarf-chain-loach** (rank 80): page says Peaceful; source says conflicting reports: peaceful vs aggressive to sedentary/long-finned fish; bold
- **three-spot-gourami** (rank 83): page says Semi aggressive; source says territorial; some individuals spiteful with age, others peaceful
- **silver-tip-tetra** (rank 93): page says Semi aggressive; source says peaceful, lively
- **blunthead-cichlid** (rank 94): page says Semi aggressive; source says peaceful to other species, quarrelsome with own kind
- **elephant-nose** (rank 103): page says Semi aggressive; source says quiet but territorial; peaceful to other species
- **blue-acara** (rank 108): page says Semi aggressive; source says peaceful for a cichlid of its size
- **macmaster-s-dwarf-cichlid** (rank 118): page says Peaceful; source says not rated; female hyper-aggressive in small tanks
- **wrestling-halfbeak** (rank 122): page says Semi aggressive; source says flighty; peaceful with suitable tankmates
- **six-barred-panchax** (rank 141): page says Semi aggressive; source says peaceful with other species
- **striped-glass-catfish** (rank 144): source says it eats small fish or shrimp; not flagged predatory
- **striped-kribensis** (rank 145): page says peaceful; source says shy and retiring; territorial when breeding
- **sulphur-headed-hap** (rank 146): page says Semi-aggressive; source says relatively peaceful; males territorial when spawning

### Stored size well above the published length (not changed)

- **endlers-livebearer** (rank 60): stored 4 cm vs source 2.5 cm (left as is)
- **penguin-tetra** (rank 92): stored 6 cm vs source 3.6 cm (left as is)
- **silver-hatchetfish** (rank 140): stored 6 cm vs source 4 cm (left as is)

### Tank sizes in the optional file

- **zebra-danio:** 60 L now, 81 L in Seriously Fish (base 90x30 cm)
- **swordtail:** 75 L now, 108 L in Seriously Fish (base 120x30 cm)
- **white-cloud-mountain-minnow:** 40 L now, 54 L in Seriously Fish (base 60x30 cm)
- **honey-gourami:** 40 L now, 54 L in Seriously Fish (base 60x30 cm)
- **rosy-barb:** 75 L now, 90 L in Seriously Fish (base 100x30 cm)
- **rainbow-shark:** 150 L now, 243 L in Seriously Fish (base 120x45 cm)
- **peppered-corydoras:** 60 L now, 70 L in Seriously Fish (base 61x38 cm)
- **emperor-tetra:** 75 L now, 81 L in Seriously Fish (base 90x30 cm)
- **glowlight-tetra:** 60 L now, 68 L in Seriously Fish (base 60x38 cm)
- **lemon-tetra:** 60 L now, 72 L in Seriously Fish (base 80x30 cm)
- **serpae-tetra:** 60 L now, 72 L in Seriously Fish (base 80x30 cm)
- **redtail-black-shark:** 150 L now, 243 L in Seriously Fish (base 120x45 cm)
- **frontosa:** 450 L now, 864 L in Seriously Fish (base 240x60 cm)
- **kissing-gourami:** 200 L now, 304 L in Seriously Fish (base 150x45 cm)
- **silver-tip-tetra:** 60 L now, 68 L in Seriously Fish (base 60x38 cm)
- **pictus-catfish:** 200 L now, 243 L in Seriously Fish (base 120x45 cm)
- **elephant-nose:** 200 L now, 243 L in Seriously Fish (base 120x45 cm)
- **pearl-danio:** 75 L now, 81 L in Seriously Fish (base 90x30 cm)
- **scissortail-rasbora:** 110 L now, 243 L in Seriously Fish (base 120x45 cm)
- **wrestling-halfbeak:** 60 L now, 68 L in Seriously Fish (base 60x38 cm)
- **five-banded-barb:** 60 L now, 72 L in Seriously Fish (base 80x30 cm)
- **gold-barb:** 75 L now, 81 L in Seriously Fish (base 90x30 cm)
- **marbled-hatchetfish:** 60 L now, 68 L in Seriously Fish (base 75x30 cm)
- **silver-hatchetfish:** 90 L now, 108 L in Seriously Fish (base 120x30 cm)

### Held for a manual check

- **kuhli-loach** (Seriously Fish): Seriously Fish files aquarium kuhlis under Pangio semicincta, so FishTankr's P. kuhlii row needs a name decision first
- **siamese-algae-eater** (Seriously Fish, Crossocheilus langei profile): FishTankr lists Crossocheilus oblongus, which Seriously Fish says is not the fish sold; the traded fish is mostly C. langei. It also wants 6 or more in about 304 L, against "can be kept singly" in 100 L now
- **yoyo-loach** (Seriously Fish, Botia almorhae profile): No working B. lohachata profile; only the B. almorhae group profile, with genus-level group advice
- **royal-whiptail-catfish** (FishBase; Aquarium Glaser): No Seriously Fish profile; FishBase and Aquarium Glaser only
- **crimson-spotted-rainbowfish** (FishBase; Native Fish Australia): No Seriously Fish profile; FishBase and Native Fish Australia give wild habitat ranges
- **madagascar-rainbowfish** (Seriously Fish for Bedotia madagascariensis; FishBase for B. geayi): Seriously Fish says fish sold as Bedotia geayi are usually B. madagascariensis; name decision first
- **otocinclus** (FishBase; Practical Fishkeeping): No Seriously Fish profile for O. vittatus
- **black-banded-rainbowfish** (FishBase; Fishkeeper (Maidenhead Aquatics)): No Seriously Fish profile; FishBase gives two conflicting ranges
- **firetail-gudgeon** (FishBase; ANGFA Rainbowfish site (gudgeons)): No Seriously Fish profile; FishBase range (10 to 30 °C) is wild extremes
- **southern-pygmy-perch** (FishBase; Native Fish Australia + ANGFA Rainbowfish site): No Seriously Fish profile. ANGFA says they die at 29 °C, but FishTankr allows up to 30 °C: worth fixing first
- **spiny-eel** (FishBase; Fishkeeper (UK)): No Seriously Fish profile for Macrognathus aculeatus
- **cochu-s-blue-tetra** (FishBase; The Aquarium Wiki): No Seriously Fish profile; second source is a community wiki. Current source link is labelled FishBase but points to Wikipedia
- **twig-catfish** (FishBase; ScotCat factsheet): FishTankr lists Farlowella acus, a threatened Venezuelan endemic; the trade fish is usually F. vittata, which has a Seriously Fish profile

## What no source gave

- **Minimum group number:** 30 batch 2 species, mostly livebearers, gouramis, cichlids and killifish. The profiles give a ratio (one male to several females) or advise a pair, not a minimum. Stored values are kept.
- **Shoaling or schooling:** not stated for about 45 species. The `is_schooling` flag isn't changed in this batch.
- **Temperament:** Seriously Fish rates 9 species as "unknown".
- **Tank base:** rummynose tetra, elegant cory, blue acara and two-stripe killifish.

## Site problems found along the way

- **Minimum tank length is too short on most pages.** It is worked out as adult size times 4, or 6 for active fish (`requiredSwimLengthCm`), not stored. For small schooling fish that comes out at a third to a half of the Seriously Fish tank base: 30 cm against 90 cm for the zebra danio, 12 cm against 45 cm for the ember tetra. Worth a separate change to the rule.
- **Pages contradict themselves on predation.** Most peaceful species list larger predators under "Likely conflicts" while the compatibility box says "no known fin-nipping or predation risks".
- **Group size wording disagrees** on a few pages (lemon cichlid, blue acara, princess of Burundi, six-barred panchax, sulphur-headed hap).
- **Australian rainbowfish:** FishTankr gives this name to Melanotaenia australis, which sources call the western rainbowfish, while its "western rainbowfish" page is M. gracilis.
- **Red-chin panchax** links a Seriously Fish address for a subspecies that is no longer recognised.

### Name notes

- **kuhli-loach** (Pangio kuhlii): Seriously Fish URL for Pangio kuhlii shows the Pangio semicincta profile (most aquarium 'kuhli' loaches are P. semicincta)
- **bristlenose-pleco** (Ancistrus cirrhosus): Seriously Fish treats the aquarium bristlenose as Ancistrus sp. '3' (A. cf. cirrhosus); identity unresolved, not true A. cirrhosus
- **pygmy-corydoras** (Corydoras pygmaeus): Seriously Fish uses Gastrodermus pygmaeus (moved from Corydoras in 2024)
- **rummynose-tetra** (Hemigrammus rhodostomus): Seriously Fish lists it as Petitella rhodostoma (move proposed 2020); notes most fish sold as rummynose are H. bleheri
- **panda-corydoras** (Corydoras panda): Seriously Fish uses Hoplisoma panda (moved from Corydoras in 2024)
- **peppered-corydoras** (Corydoras paleatus): Seriously Fish uses Hoplisoma paleatum (moved from Corydoras in 2024)
- **julii-cory** (Corydoras julii): Seriously Fish now lists it as Hoplisoma julii (genus moved after 2024 phylogenomic study)
- **serpae-tetra** (Hyphessobrycon eques): Seriously Fish now lists it as Megalamphodus eques (moved from Hyphessobrycon in 2024)
- **siamese-algae-eater** (Crossocheilus oblongus): Chunk listed C. siamensis; FishTankr shows C. oblongus. SF says 'C. siamensis' is invalid and true C. oblongus is almost certainly not the traded fish; traded SAE is mostly C. langei (profile used), also C. atrilimes.
- **yoyo-loach** (Botia lohachata): SF has no working B. lohachata page; SF treats B. lohachata as an uncertain member of the B. almorhae group (sometimes a synonym). Yoyo loach data taken from the B. almorhae profile.
- **red-rainbowfish** (Glossolepis incisus): Seriously Fish now spells it Glossolepis incisa (2026 change per Eschmeyer's Catalog of Fishes)
- **sterba-s-corydoras** (Corydoras sterbai): Seriously Fish now lists it as Hoplisoma sterbai (genus moved after 2024 phylogenomic study)
- **bleeding-heart-tetra** (Hyphessobrycon erythrostigma): Seriously Fish now lists it as Megalamphodus erythrostigma (2024 Characidae phylogenomic study)
- **royal-whiptail-catfish** (Sturisoma aureum): FishBase and Aquarium Glaser use Sturisomatichthys aureus (genus moved from Sturisoma)
- **peacock-cichlid** (Aulonocara stuartgranti): Some authors treat A. hansbaenschi and A. steveni as synonyms (per SF)
- **dwarf-spotted-danio** (Danio nigrofasciatus): SF notes Eschmeyer's Catalog (2026) now lists it as Brachydanio nigrofasciatus
- **eastern-rainbowfish** (Melanotaenia splendida): SF: former subspecies M. s. splendida now just M. splendida; M. s. inornata synonymised
- **kenyi-cichlid** (Maylandia lombardoi): SF: accepted as Maylandia lombardoi (Eschmeyer 2026), formerly Pseudotropheus; many sources use Metriaclima
- **kissing-gourami** (Helostoma temminkii): SF spells it Helostoma temminckii (temminkii is the former spelling)
- **madagascar-rainbowfish** (Bedotia geayi): SF says aquarium fish traded as B. geayi are usually misidentified Bedotia madagascariensis; B. geayi itself has no SF profile
- **red-zebra-cichlid** (Maylandia estherae): Formerly Pseudotropheus estherae
- **dwarf-chain-loach** (Ambastaia sidthimunki): Formerly Botia / Yasuhikotakia sidthimunki
- **glowlight-rasbora** (Trigonopoma pauciperforatum): Live page uses Trigonopoma pauciperforatum (SF common name Glowlight Rasbora, also sold as redline rasbora); the species list for this chunk said Trigonostigma hengeli
- **pacific-blue-eye** (Pseudomugil signifer): SF notes it may later be split into two or more taxa
- **elegant-cory** (Corydoras elegans): Seriously Fish now lists it as Gastrodermus elegans (Corydoras split into five genera, 2024).
- **schwartz-s-cory** (Corydoras schwartzi): Seriously Fish now lists it as Hoplisoma schwartzi (2024 Corydoras split).
- **black-phantom-tetra** (Hyphessobrycon megalopterus): Seriously Fish now lists it as Megalamphodus megalopterus (2024).
- **head-and-taillight-tetra** (Hemigrammus ocellifer): Seriously Fish now lists it as Holopristis ocellifera (2024). Chunk list had no scientific name; FishTankr page shows Hemigrammus ocellifer.
- **elephant-nose** (Gnathonemus petersii): Chunk list had no scientific name; FishTankr page shows Gnathonemus petersii.
- **blue-acara** (Aequidens pulcher): Chunk lists Andinoacara pulcher but FishTankr page shows Aequidens pulcher; SF uses Andinoacara pulcher (genus since 2009)
- **licorice-gourami** (Parosphromenus deissneri): SF says the name is widely misapplied; hobby fish sold as P. deissneri are usually other Parosphromenus species
- **wrestling-halfbeak** (Dermogenys pusilla): SF notes D. siamensis and D. sumatrana are often traded under the same common name
- **salt-and-pepper-cory** (Corydoras habrosus): SF uses Hoplisoma habrosum (moved by Dias et al. 2024)
- **arulius-barb** (Dawkinsia arulius): SF notes fish traded as arulius barb are often D. tambraparniei
- **long-finned-tetra** (Brycinus longipinnis): SF gives current name Bryconalestes longipinnis (genus revalidated, Zanata & Vari 2005)
- **princess-of-burundi** (Neolamprologus brichardi): SF notes Duftner et al. 2007 proposed it as a form of N. pulcher; SF and FishBase still list it as a species
- **red-chin-panchax** (Epiplatys dageti): SF says subspecies E. d. dageti and E. d. monroviae are not currently valid; FishTankr links the old epiplatys-dageti-dageti URL
- **spanner-barb** (Barbodes lateristriga): SF gives current name Striuntius lateristriga (Ren et al. 2020; Catalog of Fishes and FishBase agree)
- **splash-tetra** (Copella arnoldi): Zarske 2011 treats Guianas fish as C. carsevennensis; Mol 2012 calls them synonyms (per SF)
- **sulphur-headed-hap** (Otopharynx lithobates): Sometimes sold as 'Aristochromis sp. red top' (erroneous, per SF)
- **twig-catfish** (Farlowella acus): F. acus is a Lake Valencia (Venezuela) endemic, IUCN Vulnerable; SF says older literature used F. acus for F. vittata, the usual trade twig catfish
- **two-stripe-killifish** (Aphyosemion bivittatum): Also placed in Chromaphyosemion by some sources (e.g. fishi-pedia); SF and FishBase use Aphyosemion
- **australian-rainbowfish** (Melanotaenia australis): Common name mismatch: SF and Fishes of Australia call M. australis the Western rainbowfish; 'Australian rainbowfish' usually means M. fluviatilis

Name changes are noted only. Scientific names aren't changed in this batch, because the update matches rows on them.
