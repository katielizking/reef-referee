-- Batch 3 of the species sourcing pass, reviewed 2027-01-01. Run after
-- batches 1 and 2. Safe to run more than once. Evidence and reasons are in
-- docs/species-sourcing/batch3-report.md.

-- 1. Published tank length column (same as migration 20270101120000).
alter table public.species add column if not exists min_tank_length_cm numeric;

-- 2. Species held back from batch 2. Names follow the fish actually sold,
-- where Seriously Fish says the traded fish is a different species.
update public.species set
  scientific_name = 'Crossocheilus langei',
  min_group_size = 6,
  native_temp_min_c = 20,
  native_temp_max_c = 26,
  native_ph_min = 6,
  native_ph_max = 7.5,
  min_tank_litres = 304,
  care_source_label = 'Seriously Fish',
  care_source_url = 'https://www.seriouslyfish.com/species/crossocheilus-langei/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'medium'
where slug = 'siamese-algae-eater' and care_confidence in ('unreviewed', 'low');

update public.species set
  scientific_name = 'Pangio semicincta',
  adult_size_cm = 10,
  native_temp_min_c = 21,
  native_temp_max_c = 26,
  native_ph_min = 3.5,
  native_ph_max = 7,
  care_source_label = 'Seriously Fish',
  care_source_url = 'https://www.seriouslyfish.com/species/pangio-semicincta/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'medium'
where slug = 'kuhli-loach' and care_confidence in ('unreviewed', 'low');

update public.species set
  scientific_name = 'Botia almorhae',
  adult_size_cm = 16,
  native_temp_min_c = 19,
  native_temp_max_c = 27.5,
  native_ph_min = 6,
  native_ph_max = 7.5,
  min_tank_litres = 243,
  care_source_label = 'Seriously Fish',
  care_source_url = 'https://www.seriouslyfish.com/species/botia-almorhae/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'medium'
where slug = 'yoyo-loach' and care_confidence in ('unreviewed', 'low');

update public.species set
  scientific_name = 'Farlowella vittata',
  native_temp_min_c = 24,
  native_temp_max_c = 27,
  native_ph_min = 6,
  native_ph_max = 7,
  care_source_label = 'Seriously Fish',
  care_source_url = 'https://www.seriouslyfish.com/species/farlowella-vittata/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'medium'
where slug = 'twig-catfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  scientific_name = 'Otocinclus macrospilus',
  native_temp_min_c = 21,
  native_temp_max_c = 26,
  native_ph_min = 5.5,
  native_ph_max = 7.5,
  care_source_label = 'Seriously Fish',
  care_source_url = 'https://seriouslyfish.com/species/otocinclus-macrospilus',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'medium'
where slug = 'otocinclus' and care_confidence in ('unreviewed', 'low');

update public.species set
  scientific_name = 'Bedotia madagascariensis',
  min_group_size = 8,
  care_source_label = 'Seriously Fish (size, group and tank; its water range is a wild reading, so water is unchanged)',
  care_source_url = 'https://www.seriouslyfish.com/species/bedotia-madagascariensis/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'low'
where slug = 'madagascar-rainbowfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  scientific_name = 'Sturisomatichthys aureus',
  native_temp_min_c = 24,
  native_temp_max_c = 28,
  native_ph_min = 6,
  native_ph_max = 7.5,
  care_source_label = 'FishBase; Aquarium Glaser',
  care_source_url = 'https://www.aquariumglaser.de/en/fisharchive/sturisomatichthys-aureus-2/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'low'
where slug = 'royal-whiptail-catfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  native_temp_min_c = 23,
  native_temp_max_c = 27,
  native_ph_min = 6.5,
  native_ph_max = 7.5,
  care_source_label = 'Aquarium Glaser; Fishkeeper (Maidenhead Aquatics)',
  care_source_url = 'https://www.aquariumglaser.de/en/22-spiny-eels/macrognathus-aculeatus-bangka-2/',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'low'
where slug = 'spiny-eel' and care_confidence in ('unreviewed', 'low');

update public.species set
  native_temp_min_c = 20,
  native_temp_max_c = 30,
  native_ph_min = 5.5,
  native_ph_max = 8,
  care_source_label = 'Fishkeeper (Maidenhead Aquatics); ANGFA',
  care_source_url = 'https://www.fishkeeper.co.uk/fish/freshwater/rainbow-fish/blackbanded-rainbowfish',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'low'
where slug = 'black-banded-rainbowfish' and care_confidence in ('unreviewed', 'low');

update public.species set
  adult_size_cm = 8.5,
  native_temp_min_c = 10,
  native_temp_max_c = 21,
  native_ph_min = 7,
  native_ph_max = 7.5,
  care_source_label = 'ANGFA; Native Fish Australia',
  care_source_url = 'https://rainbowfish.angfa.org.au/temperate_perches/nannoperca_australis.html',
  care_reviewed_on = date '2027-01-01',
  care_confidence = 'medium'
where slug = 'southern-pygmy-perch' and care_confidence in ('unreviewed', 'low');

-- 3. Temperament, fin-nipping and predation flags that disagree with the
-- care source (reasons in the batch 3 report).
update public.species set temperament = 'semi-aggressive' where slug = 'dwarf-gourami';
update public.species set temperament = 'peaceful', fin_nipper = false where slug = 'dwarf-spotted-danio';
update public.species set temperament = 'peaceful' where slug = 'silver-tip-tetra';
update public.species set temperament = 'peaceful' where slug = 'blue-acara';
update public.species set temperament = 'peaceful' where slug = 'six-barred-panchax';
update public.species set temperament = 'peaceful' where slug = 'black-skirt-tetra';
update public.species set temperament = 'peaceful' where slug = 'southern-pygmy-perch';
update public.species set fin_nipper = false where slug = 'threadfin-rainbowfish';
update public.species set fin_nipper = false where slug = 'black-kuhli-loach';
update public.species set fin_nipper = false where slug = 'african-butterflyfish';
update public.species set fin_nipper = true where slug = 'yoyo-loach';
update public.species set predatory = true where slug = 'silver-dollar';
update public.species set predatory = true where slug = 'striped-glass-catfish';
update public.species set predatory = true where slug = 'spiny-eel';

-- 4. Published tank base length from each species' care source.
update public.species s set min_tank_length_cm = v.len
from (values
  ('arulius-barb', 120),
  ('australian-rainbowfish', 120),
  ('black-kuhli-loach', 60),
  ('black-phantom-tetra', 80),
  ('black-ruby-barb', 80),
  ('blackline-rasbora', 60),
  ('bleeding-heart-tetra', 90),
  ('blue-acara', 120),
  ('blunthead-cichlid', 120),
  ('bristlenose-pleco', 60),
  ('checkered-barb', 75),
  ('clown-barb', 120),
  ('discus', 120),
  ('dwarf-chain-loach', 80),
  ('dwarf-gourami', 60),
  ('dwarf-rasbora', 45),
  ('dwarf-spotted-danio', 60),
  ('eastern-rainbowfish', 120),
  ('elephant-nose', 120),
  ('ember-tetra', 45),
  ('emerald-catfish', 120),
  ('emperor-tetra', 90),
  ('empire-gudgeon', 80),
  ('endlers-livebearer', 45),
  ('five-banded-barb', 80),
  ('flagtail-catfish', 120),
  ('flame-tetra', 60),
  ('frontosa', 240),
  ('german-blue-ram', 60),
  ('glass-bloodfin-tetra', 60),
  ('glass-catfish', 90),
  ('glowlight-rasbora', 90),
  ('glowlight-tetra', 60),
  ('gold-barb', 90),
  ('guppy', 45),
  ('harlequin-rasbora', 60),
  ('head-and-taillight-tetra', 60),
  ('honey-gourami', 60),
  ('hongsloi-dwarf-cichlid', 45),
  ('japanese-medaka', 45),
  ('julii-cory', 90),
  ('kenyi-cichlid', 120),
  ('kissing-gourami', 150),
  ('kribensis', 60),
  ('kuhli-loach', 60),
  ('lemon-cichlid', 75),
  ('lemon-tetra', 80),
  ('licorice-gourami', 40),
  ('long-finned-tetra', 120),
  ('lyretail-killifish', 45),
  ('macmaster-s-dwarf-cichlid', 45),
  ('madagascar-rainbowfish', 120),
  ('malawi-blue-dolphin', 150),
  ('marbled-hatchetfish', 75),
  ('mcculloch-s-rainbowfish', 60),
  ('melon-barb', 90),
  ('murray-river-rainbowfish', 90),
  ('neon-tetra', 60),
  ('oscar', 150),
  ('otocinclus', 45),
  ('pacific-blue-eye', 60),
  ('panda-corydoras', 45),
  ('paradise-fish', 80),
  ('pea-puffer', 30),
  ('peacock-cichlid', 120),
  ('peacock-gudgeon', 45),
  ('pearl-danio', 90),
  ('pearl-gourami', 90),
  ('penguin-tetra', 60),
  ('peppered-corydoras', 61),
  ('pictus-catfish', 120),
  ('platy', 60),
  ('princess-of-burundi', 120),
  ('pristella-tetra', 60),
  ('pygmy-corydoras', 45),
  ('rainbow-shark', 120),
  ('red-chin-panchax', 60),
  ('red-rainbowfish', 120),
  ('red-zebra-cichlid', 120),
  ('redtail-black-shark', 120),
  ('rosy-barb', 100),
  ('royal-whiptail-catfish', 120),
  ('rusty-cichlid', 90),
  ('sailfin-molly', 76),
  ('salt-and-pepper-cory', 60),
  ('schwartz-s-cory', 60),
  ('scissortail-rasbora', 120),
  ('serpae-tetra', 80),
  ('siamese-algae-eater', 150),
  ('silver-dollar', 180),
  ('silver-hatchetfish', 120),
  ('silver-tip-tetra', 60),
  ('six-barred-panchax', 80),
  ('spanner-barb', 150),
  ('sparkling-gourami', 45),
  ('splash-tetra', 90),
  ('spotted-blue-eye', 45),
  ('sterba-s-corydoras', 45),
  ('striped-glass-catfish', 120),
  ('striped-kribensis', 60),
  ('sulphur-headed-hap', 90),
  ('swordtail', 120),
  ('threadfin-rainbowfish', 60),
  ('three-spot-gourami', 90),
  ('threestripe-dwarf-cichlid', 45),
  ('ticto-barb', 80),
  ('tiger-barb', 80),
  ('twig-catfish', 90),
  ('umbrella-cichlid', 45),
  ('upside-down-catfish', 75),
  ('western-rainbowfish', 75),
  ('white-cloud-mountain-minnow', 60),
  ('wrestling-halfbeak', 60),
  ('yellow-lab-cichlid', 90),
  ('yellow-tailed-congo-tetra', 120),
  ('yoyo-loach', 120),
  ('yucatan-sailfin-molly', 91),
  ('zebra-danio', 90)
) as v(slug, len)
where s.slug = v.slug;

update public.species s set min_tank_length_cm = v.len
from (values
  ('Aphyocharax anisitsi', 60),
  ('Apistogramma cacatuoides', 60),
  ('Apteronotus albifrons', 180),
  ('Balantiocheilos melanopterus', 240),
  ('Betta splendens', 45),
  ('Boraras brigittae', 45),
  ('Brachygobius doriae', 45),
  ('Chlamydogobius eremius', 45),
  ('Chromobotia macracanthus', 180),
  ('Corydoras aeneus', 80),
  ('Danio margaritatus', 45),
  ('Gymnocorymbus ternetzi', 75),
  ('Gyrinocheilus aymonieri', 150),
  ('Hyphessobrycon herbertaxelrodi', 80),
  ('Leporinus fasciatus', 210),
  ('Marosatherina ladigesi', 76),
  ('Melanochromis auratus', 120),
  ('Melanotaenia trifasciata', 120),
  ('Mikrogeophagus altispinosus', 90),
  ('Pantodon buchholzi', 90),
  ('Paracheirodon axelrodi', 60),
  ('Phenacogrammus interruptus', 120),
  ('Poecilia sphenops', 90),
  ('Pseudomugil tenellus', 75),
  ('Pterophyllum scalare', 100),
  ('Puntius titteya', 60),
  ('Sphaerichthys osphromenoides', 60),
  ('Synodontis multipunctatus', 120),
  ('Toxotes jaculatrix', 120)
) as v(sci, len)
where s.scientific_name = v.sci;
