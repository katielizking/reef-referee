# Release checklist

fishtankr.com is built and hosted by Lovable. Merging a pull request into `main` syncs
the code to the Lovable project, but the live site only changes when someone publishes
it from Lovable. Database migrations in `supabase/migrations` need their own check,
because a code publish does not prove they ran on the live database.

Run these steps after every merge that should reach the live site.

## 1. Merge

- The "Quality checks" workflow is green on the pull request (typecheck, format, tests,
  build, lint).
- Merge into `main`. Don't force push or rewrite `main`: Lovable keeps its history from it.

## 2. Publish

- Open the project in Lovable and check that the latest `main` commit shows in its history.
- Press Publish, then Update, so the live site rebuilds from that commit.

## 3. Database

- Compare `supabase/migrations` with the migrations the live database has run. In Lovable
  Cloud this is under the project's database view.
- Run any that are missing, oldest first. `20260928030000_species_slugs.sql` is the one that
  gives species readable addresses such as `/species/neon-tetra`.
- Never edit a migration that has already run. Add a new one instead.

## 4. Check the live site

- `https://fishtankr.com/sitemap.xml` lists `/fish-for/…` pages and species by name, not by
  long ids.
- `/species/neon-tetra` and `/fish-for/60-litre-tank` load.
- In the calculator, add one fish with no filter. The pre-stock check should say "1 look"
  with "No filter chosen yet", not "All clear".
- Export, then "Copy for a forum post", pastes a plain-text verdict with a link.

## 5. Search engines

- Google Search Console: verify the `fishtankr.com` domain and submit
  `https://fishtankr.com/sitemap.xml`.
- Bing Webmaster Tools: import the site from Search Console.
- A week later, check the pages report for errors and how many pages are indexed.
