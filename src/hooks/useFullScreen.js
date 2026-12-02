"use client";

// ─────────────────────────────────────────────────────────────
// useFullScreen — switches the exam into full-screen mode.
//
// Two things happen together:
//   1. The app swaps the cubicle illustration for a plain
//      full-window layout (isFullScreen = true).
//   2. It asks the browser for real full screen (hides tabs and
//      the address bar), like a video player does.
//
// If the student presses Esc, the browser leaves full screen and
// we notice via the "fullscreenchange" event and switch back too.
// Browsers that don't support full screen (e.g. iPhone Safari)
// still get the full-window layout.
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";

export function useFullScreen() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    function handleChange() {
      if (!document.fullscreenElement) setIsFullScreen(false);
    }
    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  function enter() {
    setIsFullScreen(true);
    document.documentElement.requestFullscreen?.().catch(() => {
      // Browser refused (or doesn't support it) — the layout still fills the window.
    });
  }

  function exit() {
    setIsFullScreen(false);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  }

  return { isFullScreen, enter, exit };
}
