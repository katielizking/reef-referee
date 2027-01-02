-- State and territory keeping rules for each species. Values are set by
-- supabase/seed/species_legality_states.sql; see docs/legality/au-states-report.md.
-- legal_by_state: array of {j, status, note, source_label, source_url, source_date},
-- one entry per jurisdiction whose lists name the fish ("AU" = EPBC threatened list).
alter table public.species add column if not exists legal_by_state jsonb not null default '[]'::jsonb;
alter table public.species add column if not exists legal_states_reviewed_on date;
