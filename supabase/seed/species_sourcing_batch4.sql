-- Batch 4 of the species sourcing pass, reviewed 2027-01-01: the 67 species
-- ranked below the top 150. Run after batches 1 to 3 (it needs the
-- min_tank_length_cm column from batch 3). Safe to run more than once.
-- Same rules as batch 2: pH and temperature set to the Seriously Fish profile,
-- adult size and group size only raised, rows reviewed at medium or high
-- confidence left alone. FishBase was read as a second source for every
-- species; see docs/species-sourcing/batch4-report.md.

-- 1. Care values from Seriously Fish.
update public.species s set
  adult_size_cm = v.size, min_group_size = v.grp,
  native_ph_min = v.phl, native_ph_max = v.phh,
  native_temp_min_c = v.tl, native_temp_max_c = v.th,
  care_source_label = 'Seriously Fish', care_source_url = v.url,
  care_reviewed_on = date '2027-01-01', care_confidence = 'medium'
from (values
  ('agassiz-s-dwarf-cichlid', 7.5, 1, 5, 7, 22, 29, 'https://www.seriouslyfish.com/species/apistogramma-agassizii/'),
  ('croaking-gourami', 7, 2, 5, 7.5, 22, 28, 'https://www.seriouslyfish.com/species/trichopsis-vittata/'),
  ('eyespot-rasbora', 3.5, 8, 5, 7.5, 20, 25, 'https://www.seriouslyfish.com/species/brevibora-dorsiocellata/'),
  ('giant-danio', 10, 8, 6, 8, 18, 25, 'https://www.seriouslyfish.com/species/devario-malabaricus/'),
  ('golden-dwarf-cichlid', 7.6, 1, 5, 7.5, 22, 27, 'https://www.seriouslyfish.com/species/nannacara-anomala/'),
  ('moonlight-gourami', 15, 1, 6, 7.5, 25, 30, 'https://www.seriouslyfish.com/species/trichopodus-microlepis/'),
  ('panduro-s-dwarf-cichlid', 7.5, 1, 4, 6.5, 22, 29, 'https://www.seriouslyfish.com/species/apistogramma-panduro/'),
  ('purple-spotted-gudgeon', 14, 1, 7, 7.5, 16, 24, 'https://www.seriouslyfish.com/species/mogurnda-adspersa/'),
  ('three-lined-pencilfish', 3.3, 10, 4, 7.5, 22, 28, 'https://www.seriouslyfish.com/species/nannostomus-trifasciatus/'),
  ('african-red-eyed-tetra', 10, 10, 6, 7.5, 24, 27, 'https://www.seriouslyfish.com/species/arnoldichthys-spilopterus/'),
  ('blue-fin-paracyprichromis', 11, 8, 7.5, 9, 24, 27, 'https://www.seriouslyfish.com/species/paracyprichromis-nigripinnis/'),
  ('blue-tetra', 6.1, 8, 6, 7, 18, 23, 'https://www.seriouslyfish.com/species/mimagoniates-microlepis/'),
  ('brown-julie', 8, 2, 8, 9.2, 23, 27, 'https://www.seriouslyfish.com/species/julidochromis-dickfeldi/'),
  ('bucktooth-tetra', 15, 12, 5.5, 7.5, 23, 28, 'https://www.seriouslyfish.com/species/exodon-paradoxus/'),
  ('cuming-s-barb', 5, 8, 5.5, 7, 20, 27, 'https://www.seriouslyfish.com/species/pethia-cumingii/'),
  ('dawn-tetra', 3.5, 6, 5.5, 7.5, 22, 27, 'https://www.seriouslyfish.com/species/aphyocharax-nattereri/'),
  ('dwarf-tiger-barb', 5.5, 8, 5, 7, 20, 26, 'https://www.seriouslyfish.com/species/puntigrus-partipentazona/'),
  ('false-rummy-nose-tetra', 5, 10, 5.5, 7, 22, 26, 'https://www.seriouslyfish.com/species/petitella-georgiae/'),
  ('filament-barb', 12, 8, 6, 7, 20, 25, 'https://www.seriouslyfish.com/species/dawkinsia-filamentosa/'),
  ('firehead-tetra', 5, 10, 5.5, 7, 23, 26, 'https://www.seriouslyfish.com/species/hemigrammus-bleheri/'),
  ('golden-julie', 8, 2, 7.5, 9, 23, 27, 'https://www.seriouslyfish.com/species/julidochromis-ornatus/'),
  ('indian-glass-barb', 6, 8, 6, 8, 18, 24, 'https://www.seriouslyfish.com/species/laubuka-laubuca/'),
  ('ocellated-kribensis', 8, 2, 5.5, 7.5, 22, 26, 'https://www.seriouslyfish.com/species/pelvicachromis-subocellatus/'),
  ('purple-emperor-tetra', 3.5, 6, 5.5, 7, 24, 27, 'https://www.seriouslyfish.com/species/inpaichthys-kerri/'),
  ('sardine-cichlid', 12.5, 8, 7.8, 9, 24, 27, 'https://www.seriouslyfish.com/species/cyprichromis-leptosoma/'),
  ('sawbwa-barb', 3.5, 8, 6, 8, 18, 22, 'https://www.seriouslyfish.com/species/sawbwa-resplendens/'),
  ('striped-goby-cichlid', 8, 1, 8, 9, 24, 28, 'https://www.seriouslyfish.com/species/eretmodus-cyanostictus/'),
  ('walking-catfish', 50, 1, 5.5, 8, 20, 26, 'https://www.seriouslyfish.com/species/clarias-batrachus/'),
  ('bengal-danio', 8, 8, 6, 8, 15, 26, 'https://www.seriouslyfish.com/species/devario-devario/'),
  ('blue-danio', 6, 8, 6.5, 7.5, 18, 26, 'https://www.seriouslyfish.com/species/danio-kerri/'),
  ('channoides-betta', 4, 2, 4, 6.5, 23, 30, 'https://www.seriouslyfish.com/species/betta-channoides/'),
  ('dwarf-flag-cichlid', 5, 2, 4.5, 7.5, 20, 28, 'https://www.seriouslyfish.com/species/laetacara-curviceps/'),
  ('fahaka-puffer', 43, 1, 6.5, 7.5, 24, 26, 'https://www.seriouslyfish.com/species/tetraodon-lineatus/'),
  ('fly-specked-hardyhead', 8, 8, 6, 6.5, 24, 30, 'https://www.seriouslyfish.com/species/craterocephalus-stercusmuscarum/'),
  ('flying-fox', 16, 4, 6, 7.5, 20, 26, 'https://www.seriouslyfish.com/species/epalzeorhynchos-kalopterus/'),
  ('giant-snakehead', 130, 1, 6, 8, 20, 30, 'https://www.seriouslyfish.com/species/channa-micropeltes/'),
  ('gold-ring-danio', 3, 8, 6.5, 7.5, 18, 26, 'https://www.seriouslyfish.com/species/brachydanio-tinwini/'),
  ('greater-scissortail-rasbora', 15, 6, 5, 7.5, 20, 26, 'https://www.seriouslyfish.com/species/rasbora-caudimaculata/'),
  ('keyhole-cichlid', 10, 2, 4, 7.5, 21, 28, 'https://www.seriouslyfish.com/species/cleithracara-maronii/'),
  ('knife-livebearer', 8, 6, 6, 8, 24, 28, 'https://www.seriouslyfish.com/species/alfaro-cultratus/'),
  ('least-rasbora', 1.6, 8, 6, 7, 20, 28, 'https://www.seriouslyfish.com/species/boraras-urophthalmoides/'),
  ('lyretail-checkerboard-cichlid', 10.2, 1, 5, 6.5, 27, 30, 'https://www.seriouslyfish.com/species/dicrossus-filamentosus/'),
  ('marbled-headstander', 14, 4, 5.5, 7.5, 20, 30, 'https://www.seriouslyfish.com/species/abramites-hypselonotus/'),
  ('nicaragua-cichlid', 25, 4, 7, 8, 23, 28, 'https://www.seriouslyfish.com/species/hypsophrys-nicaraguensis/'),
  ('ocellate-river-stingray', 35, 1, 6, 7.5, 24, 26, 'https://www.seriouslyfish.com/species/potamotrygon-motoro/'),
  ('panda-dwarf-cichlid', 8.5, 2, 5, 6.5, 24, 28, 'https://www.seriouslyfish.com/species/apistogramma-nijsseni/'),
  ('peaceful-betta', 6, 2, 5, 7.5, 20, 28, 'https://www.seriouslyfish.com/species/betta-imbellis/'),
  ('red-bellied-piranha', 35, 5, 5.5, 7.5, 24, 28, 'https://www.seriouslyfish.com/species/pygocentrus-nattereri/'),
  ('redbreast-acara', 3.7, 2, 5, 7.5, 20, 28, 'https://www.seriouslyfish.com/species/laetacara-dorsigera/'),
  ('xingu-river-stingray', 40, 1, 6, 7.5, 20, 29, 'https://www.seriouslyfish.com/species/potamotrygon-leopoldi/')
) as v(slug, size, grp, phl, phh, tl, th, url)
where s.slug = v.slug and s.care_confidence in ('unreviewed', 'low');

-- 2. Published tank base length.
update public.species s set min_tank_length_cm = v.len
from (values
  ('african-red-eyed-tetra', 120),
  ('agassiz-s-dwarf-cichlid', 60),
  ('bengal-danio', 120),
  ('blue-danio', 80),
  ('blue-fin-paracyprichromis', 120),
  ('blue-tetra', 60),
  ('brown-julie', 75),
  ('bucktooth-tetra', 120),
  ('channoides-betta', 45),
  ('croaking-gourami', 60),
  ('cuming-s-barb', 60),
  ('dawn-tetra', 60),
  ('dwarf-tiger-barb', 80),
  ('eyespot-rasbora', 45),
  ('fahaka-puffer', 120),
  ('filament-barb', 120),
  ('fly-specked-hardyhead', 76),
  ('flying-fox', 120),
  ('giant-danio', 120),
  ('gold-ring-danio', 45),
  ('golden-dwarf-cichlid', 46),
  ('golden-julie', 75),
  ('greater-scissortail-rasbora', 150),
  ('indian-glass-barb', 120),
  ('keyhole-cichlid', 90),
  ('least-rasbora', 45),
  ('lyretail-checkerboard-cichlid', 60),
  ('marbled-headstander', 120),
  ('moonlight-gourami', 90),
  ('nicaragua-cichlid', 120),
  ('ocellate-river-stingray', 240),
  ('ocellated-kribensis', 60),
  ('panda-dwarf-cichlid', 60),
  ('panduro-s-dwarf-cichlid', 60),
  ('peaceful-betta', 45),
  ('purple-emperor-tetra', 60),
  ('purple-spotted-gudgeon', 120),
  ('red-bellied-piranha', 240),
  ('sardine-cichlid', 120),
  ('sawbwa-barb', 60),
  ('striped-goby-cichlid', 90),
  ('three-lined-pencilfish', 75),
  ('walking-catfish', 210),
  ('xingu-river-stingray', 240)
) as v(slug, len)
where s.slug = v.slug;

-- 3. Minimum tank volume raised to the published figure, never lowered.
update public.species s set min_tank_litres = v.litres
from (values
  ('african-red-eyed-tetra', 108),
  ('agassiz-s-dwarf-cichlid', 54),
  ('bengal-danio', 243),
  ('blue-danio', 72),
  ('blue-fin-paracyprichromis', 205),
  ('blue-tetra', 68),
  ('brown-julie', 68),
  ('bucktooth-tetra', 243),
  ('channoides-betta', 41),
  ('croaking-gourami', 54),
  ('cuming-s-barb', 54),
  ('dawn-tetra', 54),
  ('dwarf-tiger-barb', 72),
  ('eyespot-rasbora', 41),
  ('fahaka-puffer', 450),
  ('filament-barb', 243),
  ('fly-specked-hardyhead', 68),
  ('flying-fox', 243),
  ('giant-danio', 243),
  ('gold-ring-danio', 41),
  ('golden-dwarf-cichlid', 52),
  ('golden-julie', 70),
  ('greater-scissortail-rasbora', 304),
  ('indian-glass-barb', 108),
  ('keyhole-cichlid', 81),
  ('least-rasbora', 41),
  ('lyretail-checkerboard-cichlid', 68),
  ('marbled-headstander', 108),
  ('moonlight-gourami', 81),
  ('nicaragua-cichlid', 243),
  ('ocellate-river-stingray', 1620),
  ('ocellated-kribensis', 71),
  ('panda-dwarf-cichlid', 54),
  ('panduro-s-dwarf-cichlid', 54),
  ('peaceful-betta', 41),
  ('purple-emperor-tetra', 68),
  ('purple-spotted-gudgeon', 108),
  ('red-bellied-piranha', 1296),
  ('sardine-cichlid', 243),
  ('sawbwa-barb', 54),
  ('striped-goby-cichlid', 81),
  ('three-lined-pencilfish', 68),
  ('walking-catfish', 2268),
  ('xingu-river-stingray', 1620)
) as v(slug, litres)
where s.slug = v.slug and s.min_tank_litres < v.litres;

-- Batch 1 species ranked below 150, whose tank volume batch 1 left alone.
update public.species s set min_tank_litres = v.litres
from (values
  ('Toxotes jaculatrix', 432),
  ('Leporinus fasciatus', 756),
  ('Gyrinocheilus aymonieri', 304),
  ('Sphaerichthys osphromenoides', 54),
  ('Pseudomugil tenellus', 68),
  ('Chlamydogobius eremius', 41)
) as v(sci, litres)
where s.scientific_name = v.sci and s.min_tank_litres < v.litres;

-- 4. Temperament, fin-nipping and predation flags that disagree with the source.
update public.species set temperament = 'peaceful' where slug = 'agassiz-s-dwarf-cichlid';
update public.species set temperament = 'semi-aggressive' where slug = 'knife-livebearer';
update public.species set temperament = 'semi-aggressive' where slug = 'purple-spotted-gudgeon';
update public.species set fin_nipper = true where slug = 'dawn-tetra';
update public.species set fin_nipper = true where slug = 'purple-emperor-tetra';
update public.species set fin_nipper = true where slug = 'marbled-headstander';
update public.species set fin_nipper = false where slug = 'blue-tetra';
update public.species set predatory = true where slug = 'moonlight-gourami';
update public.species set predatory = true where slug = 'banded-leporinus';
update public.species set predatory = true where slug = 'ocellate-river-stingray';
update public.species set predatory = true where slug = 'xingu-river-stingray';
