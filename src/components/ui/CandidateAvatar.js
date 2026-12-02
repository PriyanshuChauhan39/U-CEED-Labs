// A generic candidate photo placeholder (no real photo yet).

export default function CandidateAvatar({ size = 56 }) {
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden border border-zinc-400 bg-zinc-100"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" width={size * 0.85} height={size * 0.85}>
        <circle cx="20" cy="15" r="8" fill="#8a96a8" />
        <path d="M5 40c0-9 6.7-14 15-14s15 5 15 14Z" fill="#8a96a8" />
      </svg>
    </span>
  );
}
