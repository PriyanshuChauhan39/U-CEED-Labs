"use client";

// ─────────────────────────────────────────────────────────────
// useExamTimer — turns the exam's deadline into "seconds left".
//
// The exam stores a *deadline* (the clock time when time runs out),
// not a counter. So:
//   • moving between questions can never reset it,
//   • refreshing the page keeps the right time (the deadline is saved),
//   • background tabs can't make it drift.
// ─────────────────────────────────────────────────────────────

import { useEffect, useEffectEvent, useState } from "react";

export function useExamTimer({ deadline, totalSeconds, onExpire }) {
  const [now, setNow] = useState(() =>
    typeof window === "undefined" ? 0 : Date.now()
  );
  const expire = useEffectEvent(() => onExpire());

  useEffect(() => {
    if (!deadline) return; // timer only runs during the exam
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) expire();
    }, 500);
    return () => clearInterval(id);
  }, [deadline]);

  if (!deadline) return totalSeconds;
  return Math.min(totalSeconds, Math.max(0, (deadline - now) / 1000));
}
