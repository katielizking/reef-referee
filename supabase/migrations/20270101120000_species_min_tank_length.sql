-- Published tank base length for species whose care source gives one. The
-- calculator uses the larger of this and the adult size rule (4 times adult
-- size, 6 for active swimmers). Values are filled by
-- supabase/seed/species_sourcing_batch3.sql.
alter table public.species add column if not exists min_tank_length_cm numeric;
