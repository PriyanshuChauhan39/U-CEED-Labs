// The portraits on the persona cards (PersonaCard.js): flat colour with a
// thick pen line, each busy with its own problem. Invented people. The box is
// 240 × 216; the card's coloured field starts at y = 36, so heads look out
// over its top. `persona-move` is the part that moves on hover.

import { Art, Line } from "@/components/sketch/Pen";

const HAIR = "var(--color-ink)";
const BLUE = "var(--color-blue)";
const ORANGE = "var(--color-orange)";
const SUN = "var(--color-sun)";
const GREEN = "var(--color-green)";

const Sheet = ({ children }) => (
  <Art box="0 0 240 216">
    <g strokeWidth="3">{children}</g>
  </Art>
);

/** White pen marks in the background. */
const Marks = ({ d }) => <Line i={9} t={500} stroke="#fff" strokeWidth="3.4" d={d} />;

const Torso = ({ color }) => <Line i={0} t={700} fill={color} d="M36 240c-2-50 14-74 66-84 10 11 26 11 36 0 52 10 68 34 66 84z" />;

/** Neck, ears and face. `brows`, `mouth`: pen lines. */
function Head({ skin, cheek, brows, mouth, children }) {
  return (
    <>
      <Line i={1} t={300} fill={skin} d="M105 126v30c8 10 22 10 30 0v-30" />
      <Line i={1} t={300} fill={skin} d="M86 89c-9-5-16 1-15 10 1 10 9 15 18 11M154 89c9-5 16 1 15 10-1 10-9 15-18 11" />
      <Line i={2} t={700} fill={skin} d="M84 90c0-28 13-44 36-44s36 16 36 44c0 29-13 48-36 48S84 119 84 90z" />
      <path className="pen-tint" stroke="none" fill={cheek} style={{ "--i": 4 }} d="M90 111a7.5 7.5 0 1 1 15 0 7.5 7.5 0 1 1-15 0zM135 111a7.5 7.5 0 1 1 15 0 7.5 7.5 0 1 1-15 0z" />
      <Line i={5} strokeWidth="6.5" d="M106 96v.5M134 96v.5" />
      <Line i={5} strokeWidth="2.6" d="M121 98c-2 4-4 8-4 10 2 2 4 2 7 1" />
      <Line i={6} strokeWidth="2.6" d={brows} />
      {mouth && <Line i={6} strokeWidth="2.8" d={mouth} />}
      {children}
    </>
  );
}

/** A sleeve: a thick coloured line with a pen line around it. */
function Sleeve({ color, d }) {
  return (
    <>
      <Line i={6} t={400} strokeWidth="34" d={d} />
      <Line i={6} t={400} stroke={color} strokeWidth="28" d={d} />
    </>
  );
}

/** A closed hand, around 0,0. */
function Hand({ skin, at }) {
  return (
    <g transform={at}>
      <Line i={7} t={400} fill={skin} d="M-15 2c-3-11 4-19 15-19s18 7 16 18-7 16-16 16-13-6-15-15z" />
      <Line i={8} strokeWidth="2.6" d="M-5-16c-1 4-1 7 0 10M4-17c0 4 0 7 1 10M12-11c-2 2-3 4-3 6" />
    </g>
  );
}

/** Ananya, pencil up, ready for a first full paper. */
export function FirstTimer() {
  const skin = "#f3c397";
  return (
    <Sheet>
      <Marks d="M38 66v18M29 75h18M60 108v10M55 113h10M176 58v10M171 63h10" />
      <Line i={3} fill={HAIR} d="M120 8c11 0 18 7 18 16s-7 16-18 16-18-7-18-16 7-16 18-16z" />
      <Torso color={BLUE} />
      <Head skin={skin} cheek="#f09a78" brows="M99 79c4-3 8-3 12-1M129 78c4-2 8-2 12 1" mouth="M110 119c6 6 14 6 20 0">
        <Line i={4} fill={HAIR} d="M80 94C72 58 90 37 120 37s48 21 40 57c-3-11-8-18-15-23-16 5-34 4-46-1-9 6-15 13-19 24z" />
        <Line i={7} strokeWidth="2.6" d="M106 83a13 13 0 1 1-.1 0M134 83a13 13 0 1 1-.1 0M118.5 95c1-1.5 2-1.5 3 0" />
      </Head>
      <g className="persona-move" style={{ transformOrigin: "196px 216px" }}>
        <Sleeve color={BLUE} d="M196 240c0-20 0-32-2-44" />
        {/* The pencil goes through the fist: the fingers close around it */}
        <g transform="rotate(16 194 164)">
          <Line i={7} fill={SUN} d="M185 192V92l9-19 9 19v100z" />
          <Line i={8} fill="#fdd9a0" d="M185 92l9-19 9 19c-6 3-12 3-18 0z" />
          <Line i={8} fill={HAIR} d="M191 80l3-7 3 7z" />
        </g>
        <Line i={8} t={400} fill={skin} d="M177 152c8-5 24-5 31 0 5 4 5 26 0 31-7 5-24 5-31 0-5-5-5-26 0-31z" />
        <Line i={9} strokeWidth="2.6" d="M188 159h21M187 168h23M188 177h20" />
      </g>
    </Sheet>
  );
}

/** Kabir, behind the books for the boards. */
export function BoardsToo() {
  const skin = "#c98a5b";
  return (
    <Sheet>
      <Marks d="M30 62c10-2 20-2 30-1M30 74c8-1 14-1 22-1M190 58c8-1 18-1 26-1M196 70c7-1 13-1 20 0" />
      <Torso color={SUN} />
      <Head skin={skin} cheek="#b0673c" brows="M99 80c4-3 8-4 12-2M129 78c4-2 8-1 12 2">
        <Line
          i={4}
          fill={HAIR}
          d="M82 92c-9-3-12-13-6-19-6-7-1-18 8-18 0-12 14-18 22-12 5-11 23-11 28 0 9-5 21 1 21 12 10 1 14 12 8 19 5 7 2 16-6 18-1-9-4-15-9-19-7 5-15 4-19-2-5 6-15 6-20 0-5 6-11 6-16 3-6 4-10 10-11 18z"
        />
        <Line i={7} strokeWidth="2.6" fill="#fff" d="M108 117c8 3 16 3 24 0-1 9-6 13-12 13s-11-4-12-13z" />
      </Head>
      <g className="persona-move">
        <Line i={6} fill="var(--color-candy)" d="M78 155c28-2 56-2 84 0v19c-28 2-56 2-84 0z" />
        <Line i={6} fill={ORANGE} d="M68 174c34-2 68-2 102 0v21c-34 2-68 2-102 0z" />
        <Line i={7} fill={GREEN} d="M74 196c32-2 62-2 92 0v26H74z" />
        <Line i={8} stroke="#fff" d="M92 165h26M84 185h34M90 208h22" />
      </g>
      <Sleeve color={SUN} d="M42 240c-2-16 2-28 12-36M198 240c2-16-2-28-12-36" />
      <Hand skin={skin} at="translate(66 192) rotate(60)" />
      <Hand skin={skin} at="translate(174 192) rotate(-60)" />
    </Sheet>
  );
}

/** Zoya, hands on cheeks: the clock is running. */
export function ClockShy() {
  const skin = "#e8ae7e";
  return (
    <Sheet>
      <g className="persona-move" style={{ transformOrigin: "200px 76px" }}>
        <Marks d="M200 54a22 22 0 1 1-.1 0M200 76V63M200 76l9 5M186 54l-7-7M214 54l7-7" />
      </g>
      <Marks d="M42 64c-5 7-6 11-3 14s8 1 8-4c0-3-2-6-5-10zM58 92c-3 5-4 7-2 9s5 1 5-2c0-2-1-4-3-7z" />
      <Line i={3} fill={HAIR} d="M66 200C56 120 58 36 120 36s64 84 54 164c-20 8-36 4-54 4s-34 4-54-4z" />
      <Torso color={ORANGE} />
      <Head skin={skin} cheek="#e0835a" brows="M99 83c3-4 7-6 11-6M130 77c4 0 8 2 11 6" mouth="M111 122c3-4 6-4 9 0s6 4 9 0">
        <Line i={4} fill={HAIR} d="M80 98c-2-38 12-60 40-60s42 22 40 60c-17-5-31-16-39-32-7 16-22 27-41 32z" />
      </Head>
      <Sleeve color={ORANGE} d="M58 240c0-30 4-56 14-76M182 240c0-30-4-56-14-76" />
      <Hand skin={skin} at="translate(82 132) rotate(24)" />
      <Hand skin={skin} at="translate(158 132) scale(-1 1) rotate(24)" />
    </Sheet>
  );
}

/** Arjun, chin in hand, still thinking about question 1. */
export function StillOnOne() {
  const skin = "#f0b98a";
  return (
    <Sheet>
      <g className="persona-move" style={{ transformOrigin: "200px 90px" }}>
        <Marks d="M190 66c0-10 8-14 15-12s10 10 5 15c-4 4-9 6-9 13M201 93v.5" />
      </g>
      <Marks d="M34 84c0-7 5-10 10-8s7 7 3 11c-3 3-6 4-6 8M41 105v.5M62 60v.5" />
      <Torso color={GREEN} />
      <Head skin={skin} cheek="#f0b98a" brows="M98 84c4-2 8-2 12 0M129 79c4-4 9-4 13-1">
        <Line i={4} fill={HAIR} d="M84 98c4 8 9 12 16 11 12-5 28-5 40 0 7 1 12-3 16-11 1 27-14 47-36 47S83 125 84 98z" />
        <Line i={7} stroke="#fff" d="M112 121c5-2 11-2 17 1" />
        <Line i={4} fill={ORANGE} d="M80 68c-2-27 16-46 40-46s42 19 40 46z" />
        <Line i={5} fill={ORANGE} d="M75 64c30-7 60-7 90 0 2 5 2 10 0 15-30-7-60-7-90 0-2-5-2-10 0-15z" />
        <Line i={7} strokeWidth="2.6" d="M104 34c-3 6-5 12-6 18M120 31v20M136 34c3 6 5 12 6 18" />
      </Head>
      <Sleeve color={GREEN} d="M176 240c-2-32-12-52-28-72" />
      <Hand skin={skin} at="translate(138 146) rotate(-28)" />
    </Sheet>
  );
}
