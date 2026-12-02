"use client";

// Decides which layout to show.
// Desktop (cubicle illustration) needs a reasonably large, landscape
// window. Anything else gets the clean mobile layout.

import { useSyncExternalStore } from "react";

const DESKTOP_QUERY =
  "(min-width: 900px) and (min-height: 480px) and (min-aspect-ratio: 6/5)";

function subscribe(callback) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

/** Returns true / false in the browser, and null on the server. */
export function useIsDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => null
  );
}
