// "Appear for the exam", and the small moment when it unlocks: the button
// fills like a pen stroke, gives one little hop, a few palette shapes pop
// out from behind it and pen strokes light up at its sides, then fade.
// After that only the arrow keeps nudging, with a pause in between.
// (Movement: "All set" in globals.css. With "reduce motion" it just changes.)
//   ready   exam and set are both chosen
//   cheer   counts the unlocks; 0 = nothing to celebrate (already chosen)

import { Chevron, SIZES } from "@/components/site/Action";
import { FOCUS } from "@/components/site/styles";
import { Art, Line } from "@/components/sketch/Pen";

// Where each shape flies to (px from the middle of the button). They spread
// sideways and stay below the set buttons.
const PIECES = [
  { x: -182, y: -24, r: -160, size: 11, shape: "round", colour: "bg-sun" },
  { x: -150, y: -44, r: 120, size: 10, shape: "up", colour: "bg-ink" },
  { x: -92, y: -50, r: -90, size: 12, shape: "square", colour: "bg-lilac" },
  { x: -32, y: -49, r: 140, size: 9, shape: "round", colour: "bg-lime" },
  { x: 38, y: -50, r: 100, size: 9, shape: "down", colour: "bg-ink" },
  { x: 98, y: -49, r: -130, size: 11, shape: "square", colour: "bg-lilac" },
  { x: 152, y: -44, r: 160, size: 10, shape: "round", colour: "bg-sun" },
  { x: 184, y: -22, r: -80, size: 10, shape: "up", colour: "bg-ink" },
  { x: 156, y: 43, r: 90, size: 11, shape: "down", colour: "bg-lilac" },
  { x: -158, y: 41, r: -110, size: 11, shape: "square", colour: "bg-lime" },
];

export default function AppearButton({ ready, cheer }) {
  return (
    <div className="relative isolate mx-auto w-fit">
      {ready && cheer > 0 && (
        <div key={cheer} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -z-10">
          {PIECES.map((p, i) => (
            <span
              key={i}
              className={`cheer-piece absolute ${p.colour}`}
              style={{ "--x": `${p.x}px`, "--y": `${p.y}px`, "--r": `${p.r}deg`, width: p.size, height: p.size, clipPath: `var(--shape-${p.shape})` }}
            />
          ))}
        </div>
      )}
      {ready && cheer > 0 && (
        <>
          <Strokes className="right-full mr-2.5" />
          <Strokes className="left-full ml-2.5 -scale-x-100" />
        </>
      )}

      <button
        type="submit"
        disabled={!ready}
        className={`group relative isolate inline-flex items-center overflow-hidden rounded-full bg-ink/15 font-bold transition-colors duration-300 disabled:cursor-not-allowed ${SIZES.primary} ${FOCUS} ${
          ready ? `text-white hover:text-ink ${cheer > 0 ? "cheer-hop" : ""}` : "text-ink/65"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 -z-10 origin-left rounded-full bg-ink transition-[scale,background-color] duration-[450ms,300ms] ease-[cubic-bezier(0.5,0.1,0.2,1)] group-enabled:group-hover:bg-sun motion-reduce:transition-none ${
            ready ? "scale-x-100" : "scale-x-0"
          }`}
        />
        <span className="label">Appear for the exam</span>
        <Chevron className={`-mr-1 ${ready ? "cheer-nudge" : ""}`} />
      </button>
    </div>
  );
}

/** Three quick pen strokes pointing at the button; they fade on their own. */
function Strokes({ className }) {
  return (
    <div aria-hidden="true" className={`cheer-strokes is-drawn absolute top-1/2 w-7 -translate-y-1/2 ${className}`} style={{ "--d": "420ms" }}>
      <Art box="0 0 28 44">
        <Line i={0} t={240} strokeWidth="2.6" d="M26 9C22 6 18.5 3.6 14 1.6" />
        <Line i={1} t={240} strokeWidth="2.6" d="M22 22C15.5 21.4 9 21.6 2 22.4" />
        <Line i={2} t={240} strokeWidth="2.6" d="M26 35C22 38 18.5 40.6 14 42.4" />
      </Art>
    </div>
  );
}
