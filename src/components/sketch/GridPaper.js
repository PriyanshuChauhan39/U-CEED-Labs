// GridPaper — the answer-sheet background. Put it first inside a section
// that has `relative isolate`. (The moving one on black is LiveGrid.js.)
//   fade: "bottom" (hero), "edges" (inner sections) or "none"
//   dark: white lines, for black sections

const FADE = {
  bottom: "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]",
  edges: "[mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]",
  none: "",
};

export default function GridPaper({ fade = "edges", dark = false, className = "" }) {
  return <div aria-hidden="true" className={`grid-paper pointer-events-none absolute inset-0 -z-10 ${dark ? "grid-paper-dark" : ""} ${FADE[fade]} ${className}`} />;
}
