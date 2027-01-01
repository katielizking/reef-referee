-- Batch 1 of the species sourcing pass (30 species, A to D), reviewed 2027-01-01.
-- pH and temperature are set to the Seriously Fish profile figures exactly.
-- Adult size is raised where the published standard length is larger than the
-- stored value and left alone where it is smaller, because standard length
-- leaves out the tail. Minimum group size is raised only where the profile
-- states a higher minimum. Minimum tank volume and bioload factor are unchanged:
-- the profiles give a footprint, not a volume.
update public.species s set
  adult_size_cm = v.size, min_group_size = v.grp,
  native_ph_min = v.phl, native_ph_max = v.phh,
  native_temp_min_c = v.tl, native_temp_max_c = v.th,
  care_source_label = 'Seriously Fish', care_source_url = v.url,
  care_reviewed_on = date '2027-01-01', care_confidence = 'medium'
from (values
  ('Pantodon buchholzi', 12.0, 1, 6.0, 7.5, 23, 30, 'https://www.seriouslyfish.com/species/pantodon-buchholzi/'),
  ('Atractosteus spatula', 305.0, 1, 6.0, 8.0, 11, 23, 'https://www.seriouslyfish.com/species/atractosteus-spatula/'),
  ('Pterophyllum scalare', 15.0, 2, 6.0, 7.4, 24, 30, 'https://www.seriouslyfish.com/species/pterophyllum-scalare/'),
  ('Melanochromis auratus', 11.0, 4, 7.6, 8.8, 24, 28, 'https://www.seriouslyfish.com/species/melanochromis-auratus/'),
  ('Balantiocheilos melanopterus', 35.0, 5, 6.0, 8.0, 20, 28, 'https://www.seriouslyfish.com/species/balantiocheilos-melanopterus/'),
  ('Toxotes jaculatrix', 30.0, 4, 7.0, 8.0, 25, 30, 'https://www.seriouslyfish.com/species/toxotes-jaculatrix/'),
  ('Leporinus fasciatus', 30.0, 1, 5.0, 7.5, 20, 28, 'https://www.seriouslyfish.com/species/leporinus-fasciatus/'),
  ('Melanotaenia trifasciata', 15.0, 6, 6.5, 8.0, 24, 33, 'https://www.seriouslyfish.com/species/melanotaenia-trifasciata/'),
  ('Betta splendens', 7.0, 1, 6.0, 8.0, 22, 30, 'https://www.seriouslyfish.com/species/betta-splendens/'),
  ('Apteronotus albifrons', 50.0, 1, 6.0, 8.0, 23, 28, 'https://www.seriouslyfish.com/species/apteronotus-albifrons/'),
  ('Hyphessobrycon herbertaxelrodi', 4.0, 8, 5.0, 7.5, 20, 28, 'https://www.seriouslyfish.com/species/hyphessobrycon-herbertaxelrodi/'),
  ('Gymnocorymbus ternetzi', 6.0, 12, 6.0, 7.0, 20, 26, 'https://www.seriouslyfish.com/species/gymnocorymbus-ternetzi/'),
  ('Aphyocharax anisitsi', 5.5, 6, 6.0, 8.0, 18, 28, 'https://www.seriouslyfish.com/species/aphyocharax-anisitsi/'),
  ('Mikrogeophagus altispinosus', 8.0, 2, 6.0, 7.5, 24, 28, 'https://www.seriouslyfish.com/species/mikrogeophagus-altispinosus/'),
  ('Corydoras aeneus', 7.5, 5, 6.0, 8.0, 21, 27, 'https://www.seriouslyfish.com/species/corydoras-aeneus/'),
  ('Brachygobius doriae', 4.0, 6, 7.0, 8.5, 22, 28, 'https://www.seriouslyfish.com/species/brachygobius-doriae/'),
  ('Paracheirodon axelrodi', 5.0, 8, 3.5, 7.5, 23, 29, 'https://www.seriouslyfish.com/species/paracheirodon-axelrodi/'),
  ('Marosatherina ladigesi', 8.0, 6, 7.0, 8.0, 22, 28, 'https://www.seriouslyfish.com/species/marosatherina-ladigesi/'),
  ('Danio margaritatus', 2.5, 6, 6.5, 7.5, 20, 26, 'https://www.seriouslyfish.com/species/danio-margaritatus/'),
  ('Puntius titteya', 5.0, 6, 6.0, 8.0, 20, 27, 'https://www.seriouslyfish.com/species/puntius-titteya/'),
  ('Boraras brigittae', 2.0, 8, 4.0, 7.0, 20, 28, 'https://www.seriouslyfish.com/species/boraras-brigittae/'),
  ('Gyrinocheilus aymonieri', 28.0, 1, 6.0, 8.0, 22, 26, 'https://www.seriouslyfish.com/species/gyrinocheilus-aymonieri/'),
  ('Sphaerichthys osphromenoides', 6.0, 4, 4.0, 6.5, 26, 31, 'https://www.seriouslyfish.com/species/sphaerichthys-osphromenoides/'),
  ('Chromobotia macracanthus', 40.0, 5, 5.0, 7.0, 24, 30, 'https://www.seriouslyfish.com/species/chromobotia-macracanthus/'),
  ('Apistogramma cacatuoides', 8.0, 1, 5.0, 6.0, 22, 29, 'https://www.seriouslyfish.com/species/apistogramma-cacatuoides/'),
  ('Poecilia sphenops', 9.0, 3, 7.0, 8.5, 21, 28, 'https://www.seriouslyfish.com/species/poecilia-sphenops/'),
  ('Phenacogrammus interruptus', 8.0, 6, 6.0, 7.5, 23, 28, 'https://www.seriouslyfish.com/species/phenacogrammus-interruptus/'),
  ('Synodontis multipunctatus', 15.0, 4, 7.5, 8.5, 24, 28, 'https://www.seriouslyfish.com/species/synodontis-multipunctatus/'),
  ('Pseudomugil tenellus', 5.5, 8, 5.5, 7.5, 25, 32, 'https://www.seriouslyfish.com/species/pseudomugil-tenellus/'),
  ('Chlamydogobius eremius', 6.0, 1, 7.0, 8.5, 20, 28, 'https://www.seriouslyfish.com/species/chlamydogobius-eremius/')
) as v(sci, size, grp, phl, phh, tl, th, url)
where s.scientific_name = v.sci and s.care_source_url is null;
