drop policy if exists profiles_read on public.community_profiles;

create policy profiles_read on public.community_profiles
  for select
  to authenticated
  using (
    id = (select auth.uid())
    or (select public.community_is_moderator())
    or id in (select p.author_id from public.community_posts p)
    or id in (select c.author_id from public.community_comments c)
  );