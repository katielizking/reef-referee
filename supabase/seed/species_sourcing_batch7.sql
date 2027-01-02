-- Batch 7, reviewed 2027-01-02: hides two rainbowfish that aren't in the
-- aquarium trade, and lists three species under the names shops sell them as.
-- Nothing is deleted. To undo a hide, set hidden back to false. Old page
-- addresses for the two renamed species redirect to the new ones in the app.
-- Reasons are in docs/species-sourcing/batch7-report.md. Safe to run more
-- than once.

alter table public.species add column if not exists hidden boolean not null default false;

-- Leggett's rainbowfish is not kept in the hobby, and kabia rainbowfish has
-- only wild-habitat readings, so neither has aquarium care data to check.
update public.species set hidden = true
where slug in ('leggett-s-rainbowfish', 'kabia-rainbowfish');

-- Cochu's blue tetra: the fish sold under this name for decades is Knodus
-- borki, not Boehlkea fredcochui (Aquarium Glaser). The shop name stays.
update public.species set
  scientific_name = 'Knodus borki',
  adult_size_cm = 5,
  native_temp_min_c = 22, native_temp_max_c = 26,
  is_schooling = true, min_group_size = greatest(min_group_size, 10),
  temperament = 'peaceful', active = true,
  care_source_label = 'Aquarium Glaser (Knodus borki); FishBase',
  care_source_url = 'https://www.aquariumglaser.de/en/fisharchive/knodus-borki-previously-incorrectly-identified-as-boehlkea-fredcochui/',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'cochu-s-blue-tetra';

-- Emperor peacock: true Aulonocara nyassae is known from one museum specimen
-- and has never been in the trade. Shops sell mixed and hybrid peacocks as
-- "assorted peacock", so the row becomes that, with care taken from the
-- peacock cichlid (Aulonocara stuartgranti) these fish mostly descend from.
update public.species set
  common_name = 'Assorted peacock cichlid',
  slug = 'assorted-peacock-cichlid',
  scientific_name = 'Aulonocara sp.',
  adult_size_cm = greatest(adult_size_cm, 14),
  native_temp_min_c = 23, native_temp_max_c = 29,
  native_ph_min = 7.5, native_ph_max = 9,
  min_tank_litres = greatest(min_tank_litres, 280),
  min_tank_length_cm = greatest(coalesce(min_tank_length_cm, 0), 120),
  is_schooling = false, min_group_size = 3,
  temperament = 'semi-aggressive',
  care_source_label = 'Seriously Fish (Aulonocara stuartgranti, used for mixed trade peacocks)',
  care_source_url = 'https://www.seriouslyfish.com/species/aulonocara-stuartgranti/',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug in ('emperor-peacock-cichlid', 'assorted-peacock-cichlid');

-- Mamberamo rainbowfish: bred and sold in Australia as the red-eyed tiger
-- rainbowfish (ANGFA). Water figures are FishBase's, which cite the Mergus
-- Aquarium Atlas.
update public.species set
  common_name = 'Red-eyed tiger rainbowfish',
  slug = 'red-eyed-tiger-rainbowfish',
  adult_size_cm = greatest(adult_size_cm, 14),
  native_temp_min_c = 26, native_temp_max_c = 30,
  native_ph_min = 6.2, native_ph_max = 6.8,
  care_source_label = 'ANGFA (name and size); FishBase (Mergus Aquarium Atlas)',
  care_source_url = 'https://rainbowfish.angfa.org.au/rainbowfish_species/glossolepis/glossolepis_multisquamata.html',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug in ('mamberamo-rainbowfish', 'red-eyed-tiger-rainbowfish');
