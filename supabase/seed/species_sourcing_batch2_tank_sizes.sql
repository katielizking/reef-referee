-- Optional companion to species_sourcing_batch2.sql, reviewed 2027-01-01.
-- Raises min_tank_litres to the volume Seriously Fish gives for the species'
-- recommended base dimensions, only where that is larger than the stored value.
-- Batch 1 left tank volume alone, so this is kept separate: run it only if you
-- want the calculator's space check to follow the published tank sizes. Several
-- of these (rainbow shark, redtail black shark) are single-fish figures, so a
-- group of them needs more room than this. Never lowers a value.
update public.species s set min_tank_litres = v.litres
from (values
  ('Danio rerio', 81),
  ('Xiphophorus hellerii', 108),
  ('Tanichthys albonubes', 54),
  ('Trichogaster chuna', 54),
  ('Pethia conchonius', 90),
  ('Epalzeorhynchos frenatum', 243),
  ('Corydoras paleatus', 70),
  ('Nematobrycon palmeri', 81),
  ('Hemigrammus erythrozonus', 68),
  ('Hyphessobrycon pulchripinnis', 72),
  ('Hyphessobrycon eques', 72),
  ('Epalzeorhynchos bicolor', 243),
  ('Cyphotilapia frontosa', 864),
  ('Helostoma temminkii', 304),
  ('Hasemania nana', 68),
  ('Pimelodus pictus', 243),
  ('Gnathonemus petersii', 243),
  ('Danio albolineatus', 81),
  ('Rasbora trilineata', 243),
  ('Dermogenys pusilla', 68),
  ('Desmopuntius pentazona', 72),
  ('Barbodes semifasciolatus', 81),
  ('Carnegiella strigata', 68),
  ('Gasteropelecus sternicla', 108)
) as v(sci, litres)
where s.scientific_name = v.sci and s.min_tank_litres < v.litres;
