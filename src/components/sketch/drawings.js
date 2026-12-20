// The website's line drawings: things from a design-exam desk and from the
// Part B questions themselves. Original artwork, drawn with ./Pen.js in
// the same family as the About page doodles.
// Classes like "sk-compass" give a drawing its own movement (globals.css).

import { Art, Hidden, Line, Tint } from "./Pen";

/** A compass that swings round once and leaves a circle behind. */
export function Compass() {
  return (
    <Art box="0 0 170 170">
      <Tint i={12} color="lilac" d="M85 92V44a48 48 0 0 1 48 48z" />
      <Line i={4} t={1900} className="pen-line sk-sweep" d="M133 92a48 48 0 1 1-96 0 48 48 0 1 1 96 0" />
      <Hidden i={14} d="M85 92h48M85 92V44" />
      <g className="sk-compass">
        <Line i={0} fill="var(--color-paper)" d="M105 30l-18 46-2 16 8-13 18-45z" />
        <Line i={1} fill="var(--color-paper)" d="M113 30l16 46 4 16-10-12-17-46z" />
        <Line i={2} fill="var(--color-sun)" d="M109 18a9 9 0 1 1-.1 0" />
        <Line i={3} d="M109 18V8M96 60c8 5 18 5 26 0" />
      </g>
    </Art>
  );
}

/** The paper boat from CEED Set A, question 1, rocking on the rain water. */
export function PaperBoat() {
  return (
    <Art box="0 0 170 120">
      <g className="sk-rock">
        <Tint i={7} color="sun" d="M86 14L52 66l34 4z" />
        <Line i={0} t={700} d="M86 12C75 30 63 48 50 65c24 5 49 5 73 0C111 47 99 29 86 12z" />
        <Line i={2} d="M86 13c1 18 0 36 0 55" />
        <Line i={3} t={900} fill="var(--color-paper)" d="M16 52c8 15 19 29 33 42 25 3 51 3 76 0 13-13 23-27 31-42-11 5-22 9-33 13-24 5-49 5-73 0-12-4-23-8-34-13z" />
        <Line i={5} d="M50 66c11 10 23 19 36 27 13-8 25-17 37-27" />
      </g>
      <g className="sk-wave">
        <Line i={6} d="M4 102c9-7 17-7 26 0s17 7 26 0 17-7 26 0 17 7 26 0 17-7 26 0 17 7 26 0" />
        <Line i={8} strokeWidth="1.8" d="M34 115c8-6 15-6 23 0s15 6 23 0 15-6 23 0 15 6 23 0" />
      </g>
    </Art>
  );
}

/** Stopwatch with a ticking hand. */
export function Stopwatch() {
  return (
    <Art box="0 0 110 126">
      <Tint i={7} color="sun" d="M55 74V36a38 38 0 0 1 33 19z" />
      <Line i={0} t={900} d="M98 72C99 49 80 29 55 30 31 30 12 49 12 73c0 24 20 43 44 43 24-1 43-20 42-44" />
      <Line i={2} d="M45 10c7-1 13-1 20 0M55 11v18M88 34l8-8M91 21l9 9" />
      <Line i={4} d="M55 38v6M55 102v6M21 73h6M83 73h6" />
      <Line i={5} d="M55 73l14 10" />
      <g className="sk-tick">
        <Line i={6} d="M55 73V46" />
      </g>
      <circle cx="55" cy="73" r="3.4" fill="currentColor" stroke="none" className="pen-tint" style={{ "--i": 7 }} />
    </Art>
  );
}

/** A chair in two-point perspective, construction lines left in. */
export function Chair() {
  return (
    <Art box="0 0 150 170">
      <Hidden i={10} d="M4 78l142 20M30 60l118 14M54 6l94 12M34 96v-90M92 104V4" />
      <Tint i={9} color="lime" d="M34 92l58 9 26-21-56-8z" />
      <Line i={0} d="M34 91c19 2 39 6 58 10 9-7 17-14 26-21-19-3-37-5-56-8-9 6-18 13-28 19z" />
      <Line i={2} d="M34 92v7c19 3 38 6 58 10v-8M92 109c9-7 18-14 26-22v-7" />
      <Line i={3} d="M36 100c0 18-1 35 0 53M44 101c0 17 0 34-1 52-2 1-4 1-7 0" />
      <Line i={4} d="M84 108c0 18-1 36 0 54M92 109c1 18 0 35 0 53-3 1-5 1-8 0" />
      <Line i={5} d="M111 94c0 14 1 28 1 43M118 88c0 16 1 32 0 47-2 1-4 2-6 2M66 106c0 8 0 17-1 25" />
      <Line i={6} d="M62 72C61 53 59 34 58 15c21 3 41 5 62 8-1 19-1 38-2 57" />
      <Line i={7} d="M60 34c20 3 40 5 59 8M61 51c19 3 38 5 57 8" />
    </Art>
  );
}

/** Protractor with an arm sweeping to 30 degrees. */
export function Protractor() {
  return (
    <Art box="0 0 180 112">
      <Tint i={9} color="lilac" d="M90 92h58a58 58 0 0 0-8-29z" />
      <Line i={0} t={900} d="M12 92c0-44 35-79 78-79s78 35 78 79c-52 1-104 1-156 0z" />
      <Line i={2} d="M54 91c1-20 17-35 36-35s35 15 36 35" />
      <Line i={3} t={300} d="M90 14v9M51 24l5 8M129 24l-5 8M22 53l8 5M158 53l-8 5" />
      <Line i={4} t={300} d="M70 16l2 7M110 16l-2 7M35 37l6 5M145 37l-6 5M14 72l7 2M166 72l-7 2" strokeWidth="1.8" />
      <g className="sk-arm">
        <Line i={6} d="M90 92h86M168 87l9 5-9 5" />
      </g>
      <circle cx="90" cy="92" r="3.4" fill="currentColor" stroke="none" className="pen-tint" style={{ "--i": 7 }} />
    </Art>
  );
}

/** Cone and cylinder, hidden edges dashed. */
export function Solids() {
  return (
    <Art box="0 0 190 140">
      <Tint i={9} color="sun" d="M56 14l36 96c-11 7-24 10-36 10z" />
      <Line i={0} d="M56 12C43 45 31 77 18 109M56 12c13 33 25 65 38 97" />
      <Line i={1} d="M18 109c1 8 18 14 38 14s37-6 38-14" />
      <Hidden i={8} d="M18 109c1-8 18-13 38-13s37 5 38 13M56 14v95h38" />
      <Tint i={9} color="lilac" d="M118 46c14 8 44 8 56 0v66c-12 10-44 10-56 0z" />
      <Line i={3} t={700} d="M146 32c16 0 28 5 28 12s-12 12-28 12-28-5-28-12 12-12 28-12" />
      <Line i={4} d="M118 44c0 23-1 45 0 67 1 8 13 13 28 13s27-5 28-13c1-22 0-44 0-67" />
      <Hidden i={8} d="M118 111c2-7 14-11 28-11s26 4 28 11M146 44v67h28" />
    </Art>
  );
}

/** Set square with its measuring marks. */
export function SetSquare() {
  return (
    <Art box="0 0 130 130">
      <Tint i={8} color="lime" d="M14 116V14l102 102z" />
      <Line i={0} t={900} d="M14 116C13 82 13 48 14 13c34 34 68 69 102 103-34 1-68 1-102 0z" />
      <Line i={2} fill="var(--color-paper)" d="M34 96c-1-12-1-23 0-35 12 12 23 23 35 35-12 1-23 1-35 0z" />
      <Line i={4} t={300} d="M14 34h7M14 48h5M14 62h7M14 76h5M14 90h7M30 116v-7M44 116v-5M58 116v-7M72 116v-5M86 116v-7" strokeWidth="1.8" />
    </Art>
  );
}

/** Light bulb whose rays flicker. */
export function Bulb() {
  return (
    <Art box="0 0 120 150">
      <Tint i={7} color="sun" d="M60 34a32 32 0 0 0-19 58c5 4 7 9 7 15h24c0-6 2-11 7-15a32 32 0 0 0-19-58z" />
      <Line i={0} t={900} d="M48 107c0-6-2-11-7-15-9-6-14-16-13-27 1-18 15-31 32-31s31 13 32 31c1 11-4 21-13 27-5 4-7 9-7 15" />
      <Line i={2} d="M47 108c9 2 17 2 26 0M49 117c8 2 15 2 22 0M54 126c4 2 8 2 12 0" />
      <Line i={4} d="M50 70c3 6 5 6 8 0 2 6 5 6 7 0 2 6 4 6 6 0M55 78l1 28M66 78l-1 28" strokeWidth="1.8" />
      <g className="sk-rays">
        <Line i={6} t={240} d="M60 20V6M28 33L18 23M92 33l10-10M14 66H2M106 66h12" />
      </g>
    </Art>
  );
}

/** A big pen question mark with two small ones. */
export function Doubts() {
  return (
    <Art box="0 0 130 150">
      <Line i={0} t={700} strokeWidth="3" d="M38 52c-2-26 16-40 36-38 20 1 33 17 29 35-4 19-31 22-32 50" />
      <Line i={2} fill="var(--color-lime)" d="M70 120c6-1 9 3 8 8s-6 7-10 4-3-11 2-12" />
      <g className="sk-nod">
        <Line i={3} d="M8 96c0-9 7-13 13-11s9 9 5 14c-3 4-8 5-8 12M18 120v1" />
        <Line i={5} d="M112 84c1-7 7-9 11-7s5 8 2 11-6 4-6 9M119 105v1" />
      </g>
    </Art>
  );
}

/** Open sketchbook; a pencil keeps adding to the page. */
export function Sketchbook() {
  return (
    <Art box="0 0 190 130">
      <Line i={0} t={800} fill="var(--color-white)" d="M95 26C76 14 46 11 16 18c-1 28-1 56 0 84 30-6 60-3 79 9 19-12 49-15 79-9 1-28 1-56 0-84-30-7-60-4-79 8z" />
      <Line i={2} d="M95 27c1 28 0 56 0 83" />
      <Line i={3} d="M10 26v86c32-6 64-4 85 8 21-12 53-14 85-8V26" />
      <Tint i={8} color="lilac" d="M36 78l18-34 20 38c-13-3-25-4-38-4z" />
      <Line i={5} d="M36 78c6-12 12-23 18-34 7 13 13 25 20 38-13-3-25-4-38-4z" />
      <Line i={6} strokeWidth="1.8" d="M32 90c14-1 28 0 42 4" />
      <Line i={7} t={900} className="pen-line sk-scribble" d="M112 48c14-6 28-8 42-8M112 62c14-5 27-7 40-7M112 76c12-5 22-6 32-6" />
      <g className="sk-write">
        <Line i={8} fill="var(--color-sun)" d="M150 66l22-34 11 7-22 34-13 6z" />
        <Line i={9} d="M150 66c4 1 8 4 11 7M168 38l11 7" />
      </g>
    </Art>
  );
}

/** Paper plane on a looping dashed trail. */
export function PaperPlane() {
  return (
    <Art box="0 0 260 130">
      <Hidden i={2} d="M6 112c40 8 78-2 92-28 10-19-6-36-21-28-17 9-8 38 18 40 30 2 56-14 78-32" />
      <g className="sk-plane">
        <Line i={0} fill="var(--color-white)" d="M172 62c26-14 52-27 78-40-8 24-17 48-25 72-8-6-16-11-24-17-10-5-19-10-29-15z" />
        <Line i={1} d="M250 22c-16 18-33 36-49 55-1 9-1 18-1 27 5-6 10-11 15-17" />
      </g>
    </Art>
  );
}

/** Hand-drawn arrows. */
export function ArrowCurl() {
  return (
    <Art box="0 0 90 70">
      <Line i={0} t={600} d="M6 10C14 34 34 52 52 44c12-6 6-22-5-18-14 5 0 30 34 28" />
      <Line i={2} t={240} d="M70 44c5 3 9 6 13 10-5 4-9 7-13 11" />
    </Art>
  );
}
export function ArrowDown() {
  return (
    <Art box="0 0 40 46">
      <Line i={0} t={500} d="M3 8C19 3 32 14 28 41" />
      <Line i={2} t={240} d="M20.5 31.5C23.5 34.5 26 37.5 27.8 41.5C30 38 32.8 35 36.5 33" />
    </Art>
  );
}

/** A quick double pen line, stretched under the words it is placed on. */
export function Underline() {
  return (
    <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute inset-x-0 top-[96%] block h-[0.34em] w-full overflow-visible" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <Line i={0} t={700} vectorEffect="non-scaling-stroke" d="M4 9C70 3 180 1 296 6" />
      <Line i={4} t={600} vectorEffect="non-scaling-stroke" d="M292 8C200 8 110 11 46 17" />
    </svg>
  );
}
