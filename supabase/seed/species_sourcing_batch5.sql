-- Batch 5, reviewed 2027-01-02: a follow-up to batches 2 and 4.
-- Those batches skipped rows already marked medium or high confidence. Most of
-- those rows came from an earlier unaudited pass (20 Sep 2026) and already
-- matched Seriously Fish, but these 15 did not. Same rules as batch 2: pH and
-- temperature set to the profile, adult size and group size only raised.
-- Rows already reviewed in this pass are left alone. Safe to run more than once.
update public.species s set
  adult_size_cm = greatest(s.adult_size_cm, v.size),
  min_group_size = greatest(s.min_group_size, v.grp),
  native_ph_min = v.phl, native_ph_max = v.phh,
  native_temp_min_c = v.tl, native_temp_max_c = v.th,
  care_source_label = 'Seriously Fish', care_source_url = v.url,
  care_reviewed_on = date '2027-01-01', care_confidence = 'medium'
from (values
  ('bleeding-heart-tetra', 6, 8, 4, 7.5, 21, 28, 'https://www.seriouslyfish.com/species/hyphessobrycon-erythrostigma/'),
  ('spotted-blue-eye', 3.8, 8, 4.5, 7.5, 21, 28, 'https://www.seriouslyfish.com/species/pseudomugil-gertrudae/'),
  ('red-chin-panchax', 4.5, 6, 5, 7, 20, 30, 'https://www.seriouslyfish.com/species/epiplatys-dageti/'),
  ('six-barred-panchax', 7, 6, 5, 7, 20, 27, 'https://www.seriouslyfish.com/species/epiplatys-sexfasciatus/'),
  ('croaking-gourami', 7, 2, 5, 7.5, 22, 28, 'https://www.seriouslyfish.com/species/trichopsis-vittata/'),
  ('three-lined-pencilfish', 3.3, 10, 4, 7.5, 22, 28, 'https://www.seriouslyfish.com/species/nannostomus-trifasciatus/'),
  ('bucktooth-tetra', 15, 12, 5.5, 7.5, 23, 28, 'https://www.seriouslyfish.com/species/exodon-paradoxus/'),
  ('cuming-s-barb', 5, 8, 5.5, 7, 20, 27, 'https://www.seriouslyfish.com/species/pethia-cumingii/'),
  ('dawn-tetra', 3.5, 6, 5.5, 7.5, 22, 27, 'https://www.seriouslyfish.com/species/aphyocharax-nattereri/'),
  ('dwarf-tiger-barb', 5.5, 8, 5, 7, 20, 26, 'https://www.seriouslyfish.com/species/puntigrus-partipentazona/'),
  ('greater-scissortail-rasbora', 15, 6, 5, 7.5, 20, 26, 'https://www.seriouslyfish.com/species/rasbora-caudimaculata/'),
  ('lyretail-checkerboard-cichlid', 10.2, 1, 5, 6.5, 27, 30, 'https://www.seriouslyfish.com/species/dicrossus-filamentosus/'),
  ('ocellate-river-stingray', 35, 1, 6, 7.5, 24, 26, 'https://www.seriouslyfish.com/species/potamotrygon-motoro/'),
  ('redbreast-acara', 3.7, 2, 5, 7.5, 20, 28, 'https://www.seriouslyfish.com/species/laetacara-dorsigera/'),
  ('xingu-river-stingray', 40, 1, 6, 7.5, 20, 29, 'https://www.seriouslyfish.com/species/potamotrygon-leopoldi/')
) as v(slug, size, grp, phl, phh, tl, th, url)
where s.slug = v.slug and s.care_reviewed_on is distinct from date '2027-01-01';
