"use client";

// ─────────────────────────────────────────────────────────────
// useExitGuard — watches the ways out of a running exam.
//
//   • Browser Back: stays on the page and calls onBack (the app then
//     shows its own warning).
//   • Refresh, closing the tab, typing another address: the browser
//     shows its own "Leave site?" warning. Its wording cannot be changed.
//   • onLeave runs when the page is really being left.
//
// Switching to another tab is not leaving.
// ─────────────────────────────────────────────────────────────

import { useEffect, useEffectEvent } from "react";

export function useExitGuard({ active, onBack, onLeave }) {
  const back = useEffectEvent(onBack);
  const leave = useEffectEvent(onLeave);

  useEffect(() => {
    const handle = () => leave();
    window.addEventListener("pagehide", handle);
    return () => window.removeEventListener("pagehide", handle);
  }, []);

  useEffect(() => {
    if (!active) return;
    const page = window.location.pathname;
    // One extra history entry, so that Back lands on this same page first.
    const addEntry = () => window.history.pushState(null, "", page);

    function handleBack() {
      if (window.location.pathname !== page) return; // already gone
      addEntry();
      back();
    }
    function handleUnload(event) {
      event.preventDefault();
    }

    addEntry();
    window.addEventListener("popstate", handleBack);
    window.addEventListener("beforeunload", handleUnload);
    // No accidental pull-to-refresh on phones.
    document.documentElement.style.overscrollBehavior = "none";
    return () => {
      window.removeEventListener("popstate", handleBack);
      window.removeEventListener("beforeunload", handleUnload);
      document.documentElement.style.overscrollBehavior = "";
    };
  }, [active]);
}
