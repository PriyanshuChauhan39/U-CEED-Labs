// Small helpers for showing time.

const pad = (n) => String(n).padStart(2, "0");

/** 7200 seconds → "02:00:00" (the countdown clock). */
export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${pad(h)}:${pad(m)}:${pad(s % 60)}`;
}

/** 3725 seconds → "1 h 2 min 5 s" (the summary screen). */
export function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const parts = [];
  if (h) parts.push(`${h} h`);
  if (m || h) parts.push(`${m} min`);
  parts.push(`${s % 60} s`);
  return parts.join(" ");
}
