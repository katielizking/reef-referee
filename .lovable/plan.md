# FishTankr improvements, four priorities in depth

Checking the project for this plan changed the order and content of my earlier review. Three corrections first:

- The README is already rewritten for a worldwide audience and matches the engine. That item is dropped.
- The engine's live weights are compatibility 45%, space 35%, water 20%, with waste load shown as a separate beta screen. The project notes (AGENTS.md) still say 35/25/25/15. The notes are wrong, not the site.
- 118 of the 217 species in the live library have no care source link. This breaks the project's own data rule and is now the most serious item, so it moves into priority 2.

## Priority 1: finish what is half done

### 1.1 Softer shops page
Apply the "Softer field notes" look you chose. Shop cards, the fish search panel, the location picker, the info box and the "suggest a shop" box still use heavy 4px ink frames.

- Rounded cards with hairline borders, soft shadow and a gentle lift on hover
- A divider above each card's action row, with the search and map links aligned right
- Calmer tag chips, rounded inputs and selects
- Same wording, same behaviour, light and dark mode both checked

### 1.2 From stocking plan to cycling log
Add a "Start a cycling log for this tank" button on the calculator results. It creates a tracked tank with the plan's name and volume, then opens it in the tracker.

- The tracker stores name, litres, cycle and filter details. It has no place for a species list, so the first version carries name and volume only.
- A tank with the same name already in the tracker opens that one instead of making a duplicate.

### 1.3 Account prompts for guests
Guests can save and share without an account, and that stays. Add one quiet line after a guest saves a plan, and on the saved tanks and tracker pages: "Keep this plan on any device. Create a free account." It links to the account page and can be dismissed for the session. Members never see it.

### 1.4 Starter water that follows the first fish
The helper that moves an untouched 7.0 pH and 25 °C tank to suit the first fish added is written and tested, but I found nothing on the calculator calling it. Wire it into "add fish", with a short note saying the water target changed and why. It never overrides values the user set. 43 species cannot live in the starter settings today, so this removes a false alarm on the first click.

## Priority 2: data the score depends on

### 2.1 Source the 118 unsourced species
Each of those rows gets checked against Seriously Fish (husbandry) and FishBase (size, range), one species at a time.

- Values that match a source gain the link, review date and confidence.
- Values that differ are corrected to the source, never widened.
- Species with no citable source are listed for you to decide: keep hidden from the calculator, or remove.
- Done in batches of about 30 so each batch can be reviewed and costs stay predictable.

### 2.2 Group sizes
69 of 142 shoaling species carry a minimum group of exactly 6. Checked in the same pass as 2.1 and set to the published figure per species. Scores for existing plans will change where the real figure is higher, which is the point.

### 2.3 Same-species rules
The library already has fields for same-species behaviour (pair, harem, shoal, territorial, colony) and a sex ratio note. 133 species are still marked unreviewed, and the score does not read these fields at all; they only show on species pages.

- Fill the fields during the 2.1 pass, sourced.
- Then add one engine rule at a time, each with its own test: more than one male of a solitary species, a harem species kept without enough females, a pair species kept as three.
- Unreviewed species keep today's behaviour. No guessing.

### 2.4 Predator flags
35 species are flagged predatory. Review each flag against its source for mouth size and diet, so a small-mouthed micropredator is not treated like a true fish eater. Data only, no engine change.

### 2.5 Waste load, left as is for now
The waste-load screen still rests on the uncalibrated litres ÷ 5 rule and is already kept out of the headline score and labelled beta. Replacing it properly needs published loading data for surface area and media volume. This plan does not invent one. I will write up what evidence would be needed as a short note for you, and change nothing in the engine.

## Priority 3: library and photos

### 3.1 Photo gaps
Species with no captive photo on iNaturalist show a plain fish icon. Add a second lookup on Wikimedia Commons (freely licensed, with attribution shown), restricted to aquarium photos. First step is a count of how many species are affected, so we know whether this is 10 species or 80 before building.

### 3.2 Biotope regions
46 species sit in the "unmapped" bucket. Sourcing in 2.1 will supply distribution for many. Adding regions such as Central America, West Africa and Lake Tanganyika is a separate, later decision because it changes the biotope badge.

## Priority 4: content and housekeeping

### 4.1 Blog
The blog holds one article. Write three more, each answering a question the calculator raises, each researched and cited like the first:

1. How many tetras is enough? Shoal sizes by species
2. Hard water fish that thrive in tap water
3. Your first four weeks: cycling a tank without losing fish

### 4.2 Claims check
After 2.2 and 2.3 change scoring behaviour, update the results wording, methodology page, species pages and the existing blog article in the same change, and extend the claims test.

### 4.3 Project notes
Correct the weights and species counts in AGENTS.md. You asked for that file to stay exactly as supplied, so I will only touch it if you say so when approving.

## Order and size

```text
1.1 shops look        small
1.4 starter water     small
1.3 account prompts   small
1.2 cycling log link  small
2.1 + 2.2 sourcing    large, in batches
2.4 predator flags    medium
2.3 same-species      medium, engine change
3.1 photos            medium
4.1 articles          medium each
4.2 / 4.3 tidy up     small
```

Priority 1 is one sitting. Priority 2 is the expensive part; I will stop after each batch and report.

## Technical details

- 1.1: class changes only in `src/routes/shops.index.tsx` and `src/components/LocationPicker.tsx`, semantic tokens, Playwright check at 1280 and 390 px in both themes.
- 1.2: reuse `useCreateTank` from `src/lib/tracker.ts`; button in the calculator results (not in visualiser mode); navigate to `/tracker/$id`. No schema change.
- 1.3: small `GuestAccountHint` component reading `useAccount().isGuest`; sessionStorage dismissal guarded for SSR.
- 1.4: call `adaptWaterToFirstSpecies` from `src/lib/defaults.ts` in the workspace add-species path; goes through the existing undo history.
- 2.1, 2.2, 2.4: data only. Each batch ships as a file in `supabase/seed/` plus the live update, with `care_source_url`, `care_reviewed_on`, `care_confidence` set in the same statement.
- 2.3: engine change in `src/lib/scoring/index.ts`, which is locked. Approving this plan approves these rules only. New `IssueCode` values, added to `GROUP_CODES` where a quantity change resolves them, one case each in `scoring.test.ts`, and every component reading the output updated together.
- 3.1: second fetch in `src/components/SpeciesPortrait.tsx` only when iNaturalist returns nothing; same cache and attribution overlay.
- 4.1: `blog_posts` has no insert policy, so articles go in via seed SQL and a live insert.
- Every step ends with lint, tests, typecheck and build.

## Optional ideas

- Carry the species list into the tracker (needs a new column or table)
- New biotope regions
- A calibrated capacity model once evidence is gathered
