import { useEffect, useRef } from "react";
import { captureEvent } from "./posthog";

/** Wait this long after typing stops, so half-typed names are not logged. */
export const NO_MATCH_DELAY_MS = 1200;

/** A search worth logging: long enough to mean something, trimmed and capped. */
export function loggableSearch(query: string): string | null {
  const term = query.trim().toLowerCase().replace(/\s+/g, " ");
  if (term.length < 3) return null;
  return term.slice(0, 60);
}

/**
 * Log a fish search that found nothing, once per term per page visit. These show
 * which species people look for and the catalogue lacks, so new species can be added
 * by demand rather than alphabetically.
 */
export function useNoMatchSearchLog(query: string, hasMatches: boolean, where: string) {
  const logged = useRef(new Set<string>());
  useEffect(() => {
    const term = loggableSearch(query);
    if (!term || hasMatches || logged.current.has(term)) return;
    const timer = setTimeout(() => {
      logged.current.add(term);
      captureEvent("species_search_no_match", { term, where });
    }, NO_MATCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query, hasMatches, where]);
}
