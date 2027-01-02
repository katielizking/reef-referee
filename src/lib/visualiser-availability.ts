import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

const PREVIEW_ZONES = [
  "lovable.app",
  "gpt-eng.com",
  "gptengineer.run",
  "lovableproject.com",
  "lovableproject-dev.com",
];
const STATIC_PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/i;
const LIVE_PREVIEW_LABEL = /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/i;
const PROJECT_DEV_LABEL = /^project--[0-9a-f-]{36}-dev$/i;

/** The visualiser stays in preview while its fish models are being completed. */
export function isVisualiserHostnameAllowed(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return true;

  const zone = PREVIEW_ZONES.find((zone) => host.endsWith(`.${zone}`));
  if (!zone) return false;

  const labels = host.slice(0, -`.${zone}`.length).split(".");
  const first = labels[0] ?? "";
  if (STATIC_PREVIEW_LABEL.test(first) || PROJECT_DEV_LABEL.test(first)) return true;

  // Branded live previews have exactly one workspace label after the live label.
  return LIVE_PREVIEW_LABEL.test(first) && labels.length === 2;
}

const getHostname = createIsomorphicFn()
  .client(() => window.location.hostname)
  .server(() => new URL(getRequest().url).hostname);

export function isVisualiserAvailable(): boolean {
  return isVisualiserHostnameAllowed(getHostname());
}
