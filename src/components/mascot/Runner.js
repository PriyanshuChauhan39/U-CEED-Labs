"use client";

// Runner — a mascot that runs to its next place, then strikes its pose.
//   at         its place, in % of the box around it (set on `left`)
//   trip       ms it runs (default 800)
//   carry      arms while running, e.g. holding something
//   className  size and height; the rest goes to <Mascot>
// For "reduce motion" it simply stands in the new place.

import { useEffect, useState } from "react";
import Mascot from "./Mascot";

export default function Runner({ at, trip = 800, carry, className = "", ...figure }) {
  const [last, setLast] = useState(at);
  const [heading, setHeading] = useState(0); // -1 running left, 1 right, 0 standing

  // A new place: start running in that direction.
  if (at !== last) {
    setLast(at);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHeading(Math.sign(at - last));
  }
  useEffect(() => {
    if (!heading) return;
    const arrive = setTimeout(() => setHeading(0), trip);
    return () => clearTimeout(arrive);
  }, [heading, at, trip]);

  return (
    <div aria-hidden="true" className={`runner pointer-events-none absolute ${className}`} style={{ left: `${at}%`, transitionDuration: `${trip}ms` }}>
      <Mascot shadow={false} {...(heading ? { pose: "run", arms: carry, flip: heading < 0, tilt: 6, look: [3, 0] } : figure)} />
    </div>
  );
}
