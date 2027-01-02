-- Lets a species drop out of lists, search, suggestions and the sitemap
-- without deleting the row, so saved plans that include it still load and the
-- change can be undone by setting the flag back to false. Values are set by
-- supabase/seed/species_sourcing_batch7.sql.
alter table public.species add column if not exists hidden boolean not null default false;
