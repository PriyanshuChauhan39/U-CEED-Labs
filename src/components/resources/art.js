// One small drawing per resource, in a 120 × 90 box. The name is `art` in
// src/data/resources.js. The part in <Move> stirs when the card is hovered.

import { Line } from "@/components/sketch/Pen";

const INK = "var(--color-ink)";
const SUN = "var(--color-sun)";
const ORANGE = "var(--color-orange)";
const BLUE = "var(--color-blue)";
const GREEN = "var(--color-green)";
const CANDY = "var(--color-candy)";
const LIME = "var(--color-lime)";

const Move = ({ children }) => <g className="art-move">{children}</g>;

export const ART = {
  // The first flag on the hill
  flag: (
    <>
      <Line i={0} fill={GREEN} d="M8 80C24 52 46 50 62 62c10-10 32-8 50 18z" />
      <Line i={2} d="M58 59V12" />
      <Move>
        <Line i={3} fill={ORANGE} d="M58 12c11-5 19 5 32 0-3 8-3 15 0 23-13 5-21-5-32 0z" />
      </Move>
      <Line i={5} d="M30 74c3-5 8-8 13-9" />
    </>
  ),
  calendar: (
    <>
      <Line i={0} fill="#fff" d="M28 18c21-1 43-1 64 0 1 20 1 40 0 61-21 1-43 1-64 0-1-21-1-41 0-61z" />
      <Line i={2} fill={ORANGE} d="M28 18c21-1 43-1 64 0v16H28z" />
      <Line i={3} d="M43 10v14M77 10v14" />
      <Move>
        <Line i={4} strokeWidth="4.4" d="M43 47c4-5 13-3 12 3 0 4-4 5-7 5 4 0 9 2 8 7-1 7-11 7-14 2M76 45c-10 0-11 24 0 24s10-24 0-24z" />
      </Move>
    </>
  ),
  hourglass: (
    <>
      <Line i={0} fill="#fff" d="M42 18c0 15 13 19 13 27S42 57 42 72h36c0-15-13-19-13-27s13-12 13-27z" />
      <Line i={2} stroke="none" fill={SUN} d="M47 29h26c-3 7-11 9-13 15-2-6-10-8-13-15zM45 70c1-9 9-12 15-12s14 3 15 12z" />
      <Move>
        <Line i={3} stroke={SUN} strokeWidth="3" d="M60 44v15" />
      </Move>
      <Line i={4} fill={ORANGE} d="M36 10h48v8H36zM36 72h48v8H36z" />
    </>
  ),
  // The CEED logo of the year is laid on the sheet by ResourceCard
  numbers: (
    <>
      <Line i={0} fill="#fff" d="M18 12c18-1 35-1 52 0 1 22 1 44 0 67-17 1-34 1-52 0-1-23-1-45 0-67z" />
      <Line i={2} d="M27 59h34M27 68h22" />
      <Line i={3} fill={BLUE} d="M66 34h36v46H66z" />
      <Line i={4} fill={LIME} d="M72 40h24v10H72z" />
      <Move>
        <Line i={5} stroke="#fff" strokeWidth="4.6" d="M75 59v.1M84 59v.1M93 59v.1M75 70v.1M84 70v.1M93 70v.1" />
      </Move>
    </>
  ),
  solved: (
    <>
      <Line i={0} fill="#fff" d="M28 10c20-1 40-1 60 0 1 23 1 46 0 70-20 1-40 1-60 0-1-24-1-47 0-70z" />
      <Line i={2} fill={SUN} d="M36 18h44v30H36z" />
      <Line i={3} fill={GREEN} d="M36 48l13-18 9 11 8-9 14 16z" />
      <Line i={4} d="M37 58h34M37 67h22" />
      <Move>
        <Line i={5} fill={ORANGE} d="M90 50a16 16 0 1 1-.1 0" />
        <Line i={7} stroke="#fff" strokeWidth="4" d="M82 66l6 6 10-12" />
      </Move>
    </>
  ),
  story: (
    <>
      <Line i={0} fill="#fff" d="M12 20h44v52H12zM64 20h44v52H64z" />
      <Line i={2} fill={BLUE} d="M12 56c7-5 14 5 22 0s14 4 22 0v16H12z" />
      <Line i={3} fill={ORANGE} d="M22 54h24l-5 8H27zM34 54V30l12 18H34" />
      <Move>
        <Line i={4} fill={SUN} d="M72 28h28v18H87l-7 8v-8h-8z" />
      </Move>
      <Line i={5} d="M78 37h16M72 63c6-3 11 2 16 0s8-1 12 1" />
    </>
  ),
  kit: (
    <>
      <Line i={0} fill="#fff" d="M66 48l10-38 12 3-9 36z" />
      <Line i={1} strokeWidth="1.8" d="M74 18l5 1M72 26l5 1M70 34l5 1" />
      <Move>
        <Line i={2} fill={ORANGE} d="M52 48V20l6-12 6 12v28z" />
        <Line i={3} d="M52 20c4 2 8 2 12 0" />
      </Move>
      <Line i={3} fill={GREEN} d="M42 48l-9-27c-2-7 4-10 8-4l11 31z" />
      <Line i={4} fill={BLUE} d="M34 46c17-1 35-1 52 0l-5 35H39z" />
      <Line i={5} stroke="#fff" d="M45 58c10 1 20 1 30 0" />
    </>
  ),
  pencil: (
    <>
      <Line i={4} t={700} strokeWidth="3.2" d="M10 74c6-16 14-18 16-8s7 12 13 1 10-8 12 0" />
      <Move>
        <Line i={0} fill={ORANGE} d="M58 56L92 12l14 11-34 44z" />
        <Line i={2} fill="#fdd9a0" d="M58 56l14 11-18 7z" />
        <Line i={3} fill={CANDY} d="M85 21l7-9 14 11-7 9z" />
      </Move>
    </>
  ),
  // An artist's wooden figure in mid-step
  figure: (
    <>
      <Line i={0} fill={SUN} d="M62 6a8 9.5 0 1 1-.1 0" />
      <Line i={1} fill={SUN} d="M54 28c6-3 12-2 17 1l-3 17c-5 2-9 2-13 0z" />
      <Line i={2} fill={SUN} d="M55 48c5 2 9 2 13 0l2 8c-6 4-12 3-17 0z" />
      <Line i={3} d="M55 30L40 40l-10-9M71 31l12 11 13-8" />
      <Move>
        <Line i={4} d="M57 58L45 70l-13 9M67 58l10 11-2 14" />
      </Move>
      <Line i={5} fill="#fff" d="M30 31a3.5 3.5 0 1 1-.1 0M96 34a3.5 3.5 0 1 1-.1 0M40 37a3.5 3.5 0 1 1-.1 0M83 39a3.5 3.5 0 1 1-.1 0M45 67a3.5 3.5 0 1 1-.1 0M77 66a3.5 3.5 0 1 1-.1 0" />
    </>
  ),
  // Two quick people, one waving
  people: (
    <>
      <Line i={0} fill={BLUE} d="M24 82c0-24 4-35 17-35s17 11 17 35z" />
      <Line i={1} fill="#e9b184" d="M41 20a12 13 0 1 1-.1 0" />
      <Line i={2} fill={INK} d="M29 31c0-16 24-18 24-1-8 1-15-1-18-5-1 4-3 6-6 6z" />
      <Move>
        <Line i={3} d="M92 56c8-5 11-14 11-24" />
      </Move>
      <Line i={3} fill={ORANGE} d="M62 82c0-22 4-32 16-32s17 10 17 32z" />
      <Line i={4} fill="#f6c9a0" d="M78 24a12 13 0 1 1-.1 0" />
      <Line i={5} fill={INK} d="M66 36c-1-16 25-17 24-1l2 14c-5-3-5-12-6-17-6 2-13 1-16-1-1 3-2 4-4 5z" />
      <Line i={6} strokeWidth="1.8" d="M38 35v.1M45 35v.1M38 40c2 2 5 2 7 0M75 39v.1M82 39v.1M75 44c2 2 5 2 7 0" />
    </>
  ),
  // A building in two-point perspective
  perspective: (
    <>
      <Line i={4} strokeWidth="1.6" d="M4 50h112M60 12L4 50l56 30M60 12l56 38-56 30" />
      <Line i={0} fill="#fff" d="M60 12v68L32 65V31z" />
      <Line i={1} fill={ORANGE} d="M60 12v68l28-15V31z" />
      <Move>
        <Line i={3} fill={SUN} d="M39 38l11-6v12l-11 4zM39 55l11 2v12l-11-5z" />
      </Move>
      <Line i={5} fill="#fff" d="M69 54l9-2v17l-9 5z" />
    </>
  ),
  lamp: (
    <>
      <Line i={0} fill={INK} d="M22 80c0-9 34-9 34 0z" />
      <Line i={1} strokeWidth="3.4" d="M39 73L28 45l27-25" />
      <Line i={2} fill="#fff" d="M28 41a4.5 4.5 0 1 1-.1 0" />
      <Move>
        <Line i={3} fill={BLUE} d="M50 15l10-7c15-1 27 8 31 23L59 47C51 37 47 26 50 15z" />
        <Line i={4} fill="#fff" d="M91 31c3 7-7 13-15 16s-16 4-17 0z" />
      </Move>
      <Line i={5} d="M82 55l4 12M94 49l11 8M98 38h12" />
    </>
  ),
  // A cube being turned
  cube: (
    <>
      <Move>
        <Line i={0} fill="#fff" d="M60 14l25 13-25 13-25-13z" />
        <Line i={1} fill={CANDY} d="M35 27l25 13v30L35 57z" />
        <Line i={2} fill={BLUE} d="M85 27L60 40v30l25-13z" />
      </Move>
      <Line i={4} t={600} d="M22 48c-18 12 6 32 38 32s56-18 40-31" />
      <Line i={6} d="M98 59l1-11 11 2" />
    </>
  ),
  // The pot nobody can pour from: handle and spout on the same side
  teapot: (
    <>
      <Line i={0} strokeWidth="5" d="M79 40c23-5 25 28-3 27" />
      <Line i={1} fill={BLUE} d="M72 36c10 2 12-10 22-13l5 7c-9 4-7 17-23 22z" />
      <Line i={2} fill={BLUE} d="M28 54c0-18 12-25 27-25s27 7 27 25-11 26-27 26-27-8-27-26z" />
      <Move>
        <Line i={3} fill={ORANGE} d="M38 31c3-8 31-8 34 0-9 4-25 4-34 0z" />
        <Line i={4} fill="#fff" d="M55 14a5 5 0 1 1-.1 0" />
      </Move>
      <Line i={5} stroke="#fff" d="M37 52c1-7 4-10 9-12" />
    </>
  ),
  button: (
    <>
      <Line i={0} fill="#fff" d="M26 24h62c18 0 18 34 0 34H26c-18 0-18-34 0-34z" />
      <Line i={2} strokeWidth="3" d="M32 41h34" />
      <Move>
        <Line i={3} fill={SUN} d="M74 38l28 16-12 5 7 13-9 5-7-14-9 9z" />
      </Move>
    </>
  ),
  // Looking closely at how people use things
  lens: (
    <>
      <Line i={0} fill="#fff" d="M18 16h60v58H18z" />
      <Line i={2} fill={GREEN} d="M27 48h10v18H27z" />
      <Line i={2} fill={CANDY} d="M43 36h10v30H43z" />
      <Line i={3} d="M27 25h26" />
      <Move>
        <Line i={4} strokeWidth="6" d="M91 66l14 15" />
        <Line i={5} fill={SUN} d="M79 30a22 22 0 1 1-.1 0" />
        <Line i={6} strokeWidth="1.8" d="M71 47v.1M87 47v.1M70 56c5 5 12 5 18 0" />
      </Move>
    </>
  ),
};
