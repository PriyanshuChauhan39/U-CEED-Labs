// The drawings beside the titles of the legal pages, made with the
// website's pen (components/sketch/Pen.js).

import { Art, Line, Tint } from "@/components/sketch/Pen";

export function Padlock() {
  return (
    <Art box="-22 0 164 140">
      <Tint i={5} color="sun" d="M20 66h84v62H20z" />
      <Line i={0} t={700} d="M34 62c-1-9-1-18 1-27C38 20 48 12 60 12s23 8 26 23c2 9 2 18 1 27M46 62c-1-9-1-17 1-24 2-9 7-14 14-14s12 5 13 14c2 7 2 15 1 24" />
      <Line i={2} t={900} d="M17 63c29-2 57-2 86 0 2 21 2 42 0 63-29 2-57 2-86 0-2-21-2-42 0-63z" />
      <Line i={4} fill="currentColor" d="M60 84c6 0 9 4 9 8 0 3-2 5-4 7l3 12H53l3-12c-3-2-4-4-4-7 0-4 3-8 8-8z" />
    </Art>
  );
}

/** A page whose private lines are blacked out. */
export function Redacted() {
  return (
    <Art box="0 0 130 150">
      <Line i={0} t={900} fill="var(--color-white)" d="M18 14c22-2 43-2 65 0l31 30c1 31 1 62-1 93-32 2-63 2-95 0-2-41-2-82 0-123z" />
      <Line i={2} fill="var(--color-lilac)" d="M83 14c0 10 0 20 1 30 10 1 20 1 30 0z" />
      <Line i={3} d="M33 40c10-1 20-1 31 0M33 66c8-1 15-1 22 0M33 88c22-1 44-1 66 0M33 110c10-1 21-1 31 0" />
      <Line i={5} t={300} strokeWidth="10" d="M67 66h30M75 110h22" />
    </Art>
  );
}

/** An agreement being signed. */
export function Agreement() {
  return (
    <Art box="0 0 150 150">
      <Line i={0} t={900} fill="var(--color-white)" d="M20 12c29-2 58-2 87 0 2 42 2 84 0 126-29 2-58 2-87 0-2-42-2-84 0-126z" />
      <Line i={2} d="M36 36c18-1 37-1 55 0M36 54c18-1 37-1 55 0M36 72c12-1 23-1 35 0" />
      <Line i={4} t={900} d="M34 114c7-14 14-17 13-7-1 8-5 12-1 11 6-2 8-12 13-12 4 0 0 10 5 9 4-1 5-6 10-6" />
      <Line i={6} fill="var(--color-lime)" d="M80 102l38-52 14 10-38 52-18 9z" />
      <Line i={8} d="M80 102c5 2 10 6 14 10M110 61l14 10" />
    </Art>
  );
}

export function Scales() {
  return (
    <Art box="0 0 150 140">
      <Tint i={7} color="sun" d="M8 74h44c-3 14-11 20-22 20S11 88 8 74z" />
      <Tint i={8} color="lilac" d="M98 74h44c-3 14-11 20-22 20s-19-6-22-20z" />
      <Line i={0} d="M75 22c1 34 1 68 0 102M48 127c18-2 36-2 54 0M28 32c31-3 63-3 94 0M75 12a5 5 0 1 1-.1 0" />
      <Line i={2} d="M29 33L9 73M30 33l21 40M120 33L99 73M121 33l20 40" />
      <Line i={4} d="M6 73c16-1 32-1 47 0-3 15-12 22-23 22S9 88 6 73zM97 73c16-1 32-1 47 0-3 15-12 22-23 22s-21-7-24-22z" />
    </Art>
  );
}

export function CopyrightSign() {
  return (
    <Art box="0 0 130 130">
      <Tint i={5} color="lime" d="M68 14a54 54 0 1 1-.1 0" />
      <Line i={0} t={900} d="M112 45C103 24 84 11 62 12 33 14 11 37 12 66c1 29 25 52 54 51 29-2 52-25 51-54 0-6-2-12-4-18" />
      <Line i={2} t={700} strokeWidth="6" d="M84 50c-8-11-24-13-34-3-9 9-9 25 0 34 10 10 26 9 34-2" />
    </Art>
  );
}

/** A rubber stamp and the seal it left. */
export function Stamp() {
  return (
    <Art box="0 0 150 130">
      <Line i={0} t={700} fill="var(--color-sun)" d="M60 12c12-5 27-4 33 6 5 9-1 17-6 24-3 6-3 12-2 19H58c1-7 1-13-2-19-6-9-11-22 4-30z" />
      <Line i={2} fill="var(--color-white)" d="M30 62c28-2 56-2 84 0 2 9 2 17 0 25-28 2-56 2-84 0-2-8-2-16 0-25z" />
      <Line i={4} d="M22 106c33-2 67-2 100 0M40 118c22-1 43-1 65 0" />
      <Line i={5} d="M38 76c22-1 45-1 68 0" strokeWidth="1.8" />
    </Art>
  );
}
