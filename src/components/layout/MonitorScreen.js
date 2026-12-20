"use client";

// ─────────────────────────────────────────────────────────────
// MonitorScreen — makes the app behave like a real monitor.
//
// The interface is designed at a fixed "screen resolution" of
// 1058 × 537 px (the monitor's size in the original image). We then
// scale that whole screen up or down to fit the monitor in the
// window. Like a real display, everything keeps its proportions and
// nothing can spill over the bezel.
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";

export const SCREEN_WIDTH = 1058;
export const SCREEN_HEIGHT = 537;

export default function MonitorScreen({ children }) {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(0);
  // Design height that exactly fills the monitor box (≈ SCREEN_HEIGHT;
  // measured so rounding can never leave a gap or trim the bottom bar).
  const [height, setHeight] = useState(SCREEN_HEIGHT);

  useEffect(() => {
    // ResizeObserver tells us whenever the monitor area changes size.
    const observer = new ResizeObserver(([entry]) => {
      const { width, height: boxHeight } = entry.contentRect;
      if (!width) return; // the page is hidden (another page is open): nothing to measure
      const s = width / SCREEN_WIDTH;
      setScale(s);
      setHeight(boxHeight / s);
    });
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="absolute inset-0">
      <div
        style={{
          width: SCREEN_WIDTH,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
