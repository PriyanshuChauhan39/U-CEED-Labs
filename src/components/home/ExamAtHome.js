// The picture of the hero: Chilka sits an exam at home. The clock, the screen
// and the blank sheet in it are the three words highlighted in the text below
// (Hero.js). It looks from the sheet to the screen and back, and draws.
// Movement: "The exam at home" in globals.css. On phones the window and the
// plant fall outside the edges, so Chilka stays large enough.

import { MascotFigure } from "@/components/mascot/Mascot";
import { pencil } from "@/components/mascot/props";
import { Art, Line } from "@/components/sketch/Pen";
import Sketch from "@/components/sketch/Sketch";
import { HERO } from "@/data/home";
import SceneClock from "./SceneClock";

const INK = "var(--color-ink)";
const BLUE = "var(--color-blue)";
const ORANGE = "var(--color-orange)";
const SUN = "var(--color-sun)";
const LILAC = "var(--color-lilac)";
const LIME = "var(--color-lime)";
const PINK = "var(--color-pink)";
const GREEN = "var(--color-green)";

// On the chair: thighs forward, feet off the floor, a pencil in its hand.
const SITTING = {
  arms: {
    l: { angles: [136, 72, 0], hand: "fist", size: [20.5, 13] },
    r: { angles: [28, -18, 5], hand: "grip", size: [27, 20], holds: pencil },
  },
  legs: {
    l: { angles: [24, 96, 4], foot: "right" },
    r: { angles: [8, 84, -4], foot: "right" },
  },
  move: "exam",
};

export default function ExamAtHome({ className = "" }) {
  return (
    <div role="img" aria-label="Chilka, the mascot, taking a practice exam at home: a clock on the wall, a question on the screen and a blank sheet on the table" className={className}>
      <Sketch boil={false} delay={300} className="phone:mx-[-6%]">
        <Art box="0 0 800 326">
          <g strokeWidth="3">
            <Window />
            <Plant />
            <WallClock />
            <ellipse cx="462" cy="313" rx="226" ry="12" fill={PINK} stroke="none" />
            <Line i={0} t={900} d="M8 313c262-2 524-2 784 0" />
            <Chair />
            <Cat />
            <Table />
            {/* In front of the table, so its hand lies on the sheet */}
            <MascotFigure pose={SITTING} look={[3, 3]} x={112} y={92} scale={0.74} />
            <Screen />
            <Mug />
          </g>
        </Art>
      </Sketch>
    </div>
  );
}

function Window() {
  return (
    <g transform="translate(0 -18)">
      <Line i={1} t={700} fill={LILAC} d="M30 42c30-1 60-1 90 0 1 34 1 68 0 102-30 1-60 1-90 0-1-34-1-68 0-102z" />
      <circle className="pen-tint" style={{ "--i": 6 }} cx="94" cy="72" r="13" fill={SUN} stroke="none" />
      <path className="pen-tint" style={{ "--i": 6 }} fill="#fff" stroke="none" d="M40 126c-1-9 8-13 14-9 3-9 17-8 19 1 7-2 12 2 11 8z" />
      <Line i={3} d="M75 42c1 34 1 68 0 102M30 93c30-1 60-1 90 0" />
      <Line i={4} fill={PINK} d="M22 34h24c3 26-4 52-20 72-4-24-5-48-4-72zM128 34h-24c-3 26 4 52 20 72 4-24 5-48 4-72z" />
      <Line i={2} d="M10 33c44-1 88-1 130 0M22 151c36-1 70-1 106 0" />
    </g>
  );
}

function Plant() {
  const leaf = "M0 0C-17-14-19-42 0-62 19-42 17-14 0 0z";
  return (
    <>
      {[
        [-64, 0.86, GREEN],
        [62, 0.86, GREEN],
        [-31, 1.12, LIME],
        [34, 1.1, LIME],
        [1, 1.36, GREEN],
      ].map(([turn, size, colour], n) => (
        <g key={turn} transform={`translate(728 258) rotate(${turn}) scale(${size})`}>
          <Line i={3 + n} fill={colour} d={leaf} />
          <Line i={5 + n} strokeWidth="2.2" d="M0-2c0-16 0-30 0-44" />
        </g>
      ))}
      <Line i={1} fill={ORANGE} d="M704 264h48l-5 49h-38z" />
      <Line i={2} fill="#fff" d="M699 254c20-1 39-1 58 0 1 4 1 8 0 12-19 1-38 1-58 0-1-4-1-8 0-12z" />
    </>
  );
}

function WallClock() {
  return (
    <g transform="translate(340 72)">
      <Line i={2} t={700} fill={LIME} d="M0-34a34 34 0 1 1-.1 0" />
      <Line i={5} d="M0-27v5M27 0h-5M0 27v-5M-27 0h5" />
      <g className="home-minute">
        <Line i={6} d="M0 0v-19" />
      </g>
      <Line i={7} strokeWidth="4" d="M0 0l11 7" />
    </g>
  );
}

function Chair() {
  return (
    <>
      <Line i={2} strokeWidth="7" stroke={INK} d="M138 256l-10 55M224 256l10 55M134 284h94" />
      <Line i={1} fill={BLUE} d="M106 158c-1-8 4-12 10-12s10 3 11 10l11 90h-22z" />
      <Line i={1} fill={BLUE} d="M118 245c40-1 78-1 116 0 5 0 8 3 8 7s-3 7-8 7c-38 1-76 1-116 0-5 0-8-3-8-7s3-7 8-7z" />
    </>
  );
}

function Table() {
  return (
    <>
      <Line i={1} strokeWidth="7" d="M284 238l-5 73M644 238l5 73" />
      <Line i={0} t={900} fill={SUN} d="M286 192h356l30 34H254z" />
      <Line i={2} t={700} fill={ORANGE} d="M254 226h418v12H254z" />
      {/* The sheet, with the first lines on it */}
      <Line i={4} fill="#fff" d="M304 197h92l8 24H290z" />
      <Line i={9} t={900} strokeWidth="2.2" d="M352 213h26l-5 5h-16zM365 213v-9l-9 9M365 204l8 9" />
    </>
  );
}

function Screen() {
  return (
    <>
      <path fill={INK} stroke="none" d="M522 176h22v30h-22zM498 212c0-6 3-9 9-9h52c6 0 9 3 9 9z" />
      <rect x="420" y="30" width="226" height="152" rx="13" fill={INK} stroke="none" />
      <path fill="#fff" stroke="none" d="M430 40h206v132H430z" />
      <path fill={LILAC} stroke="none" d="M430 40h206v25H430z" />
      <g fill="currentColor" stroke="none" fontWeight="700" letterSpacing="-.3">
        <text x="440" y="57" fontSize="12.5">Sketching</text>
        <text x="626" y="57" fontSize="12.5" textAnchor="end" className="tabular-nums">
          <SceneClock />
        </text>
        <text y="89" fontSize="15.5">
          {HERO.task.map((line, i) => (
            <tspan key={line} x="440" dy={i ? 18.5 : 0}>
              {line}
            </tspan>
          ))}
        </text>
        <rect x="440" y="143" width="76" height="20" rx="4" fill={GREEN} />
        <text x="478" y="157" fontSize="11" textAnchor="middle" fill="#fff" letterSpacing="0">Save & Next</text>
      </g>
      {/* The question palette */}
      {[GREEN, ORANGE, "#fff", "#fff", "#fff"].map((colour, i) => (
        <rect key={i} x={547 + i * 16.5} y="147" width="12" height="12" rx="2.5" fill={colour} strokeWidth="1.8" />
      ))}
    </>
  );
}

function Mug() {
  return (
    <g transform="translate(405 184)">
      <g className="home-steam">
        <Line i={9} strokeWidth="2.4" d="M8-5c-4-4 3-7 0-12M16-5c-4-4 3-7 0-12" />
      </g>
      <Line i={6} d="M24 6c9-2 9 12-1 11" />
      <Line i={5} fill="#fff" d="M0 0h25l-2 24H2z" />
      <Line i={7} stroke={BLUE} strokeWidth="5" d="M3.5 11h18" strokeLinecap="butt" />
    </g>
  );
}

function Cat() {
  return (
    <g transform="translate(424 268)" stroke="none">
      <g className="home-tail">
        <path d="M98 40c16 1 22-9 14-18" fill="none" stroke={INK} strokeWidth="7" />
      </g>
      <path className="home-cat" fill={INK} d="M10 45C0 22 22 5 52 5c32 0 52 18 48 40z" />
      <path fill={INK} stroke={PINK} strokeWidth="2.4" d="M3 45c-6-11-2-22 3-27L8 5l11 8h11l10-8 3 14c5 6 6 18 0 26z" />
      <path fill="none" stroke="#fff" strokeWidth="2.2" d="M11 29c2 3 5 3 8 0M29 29c2 3 5 3 8 0" />
    </g>
  );
}
