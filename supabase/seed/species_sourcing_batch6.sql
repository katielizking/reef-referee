-- Batch 6, reviewed 2027-01-02: rainbowfish, blue-eye and gudgeon species with
-- no Seriously Fish profile. Figures come from aquarium references (FishBase's
-- temperatures here cite the Mergus Aquarium Atlas, a fishkeeping book), checked
-- against ANGFA and other hobby sources. Where sources differ, the range all of
-- them allow is used. Adult size is only raised. Confidence is low because
-- these are older or hobby references. Reasons are in
-- docs/species-sourcing/batch6-report.md. Safe to run more than once.

update public.species set
  native_temp_min_c = 24, native_temp_max_c = 26,
  native_ph_min = 8, native_ph_max = 8.5,
  care_source_label = 'FishBase (Mergus Aquarium Atlas); Aquatic Community; ANGFA',
  care_source_url = 'https://www.aquaticcommunity.com/rainbowfish/bulolo.php',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'bulolo-rainbowfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  adult_size_cm = greatest(adult_size_cm, 8.5),
  native_temp_min_c = 21, native_temp_max_c = 25,
  native_ph_min = 7.2, native_ph_max = 7.6,
  min_tank_length_cm = 60,
  care_source_label = 'FishBase (Mergus Aquarium Atlas); ANGFA; Aquatic Community',
  care_source_url = 'https://fishbase.se/summary/22670',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'cairns-rainbowfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  native_temp_min_c = 21, native_temp_max_c = 26,
  native_ph_min = 7.5, native_ph_max = 7.8,
  care_source_label = 'FishBase (Mergus Aquarium Atlas); Aquatic Community; ANGFA',
  care_source_url = 'https://fishbase.se/summary/25605',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'highland-rainbowfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  native_temp_min_c = 26, native_temp_max_c = 30,
  care_source_label = 'FishBase (Mergus Aquarium Atlas); ANGFA',
  care_source_url = 'https://www.fishbase.se/summary/25612',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'lorentz-s-rainbowfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  adult_size_cm = greatest(adult_size_cm, 3.5),
  native_temp_min_c = 24, native_temp_max_c = 28,
  care_source_label = 'FishBase (Mergus Aquarium Atlas); ANGFA; Aquatic Community',
  care_source_url = 'https://rainbowfish.angfa.org.au/blue_eye_species/pseudomugil_mellis.html',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'honey-blue-eye' and care_confidence in ('unreviewed', 'low');

update public.species set
  adult_size_cm = greatest(adult_size_cm, 4.5),
  native_temp_min_c = 15, native_temp_max_c = 25,
  care_source_label = 'ANGFA; FishBase (Mergus Aquarium Atlas); Native Fish Australia',
  care_source_url = 'https://rainbowfish.angfa.org.au/gudgeons/hypseleotris_klunzingeri.html',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'western-carp-gudgeon' and care_confidence in ('unreviewed', 'low');

update public.species set
  adult_size_cm = greatest(adult_size_cm, 5.5),
  native_temp_min_c = 15, native_temp_max_c = 25,
  care_source_label = 'ANGFA; FishBase (Mergus Aquarium Atlas)',
  care_source_url = 'https://www.rainbowfish.angfa.org.au/gudgeons/hypseleotris_galii.html',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'firetail-gudgeon' and care_confidence in ('unreviewed', 'low');

update public.species set
  adult_size_cm = greatest(adult_size_cm, 12),
  native_temp_min_c = 16, native_temp_max_c = 28,
  native_ph_min = 6.5, native_ph_max = 7.8,
  care_source_label = 'Fishkeeper (Maidenhead Aquatics); ANGFA; FishBase',
  care_source_url = 'https://www.fishkeeper.co.uk/fish/freshwater/rainbow-fish/crimson-spotted-rainbowfish',
  care_reviewed_on = date '2027-01-02', care_confidence = 'low'
where slug = 'crimson-spotted-rainbowfish' and care_confidence in ('unreviewed', 'low');
