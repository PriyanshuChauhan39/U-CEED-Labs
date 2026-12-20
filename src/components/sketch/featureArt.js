"use client";

// The four scenes of the homepage's feature slider: the mascot at work
// among line drawings, in white pen on black. The pen lines draw
// themselves and shimmer ("boil"); the mascot pops in and moves.
// (Classes "sk-…" and "m-…" are in globals.css.)

import { useEffect, useState } from "react";
import { MascotFigure } from "@/components/mascot/Mascot";
import { pencil } from "@/components/mascot/props";
import { Note } from "./Handwriting";
import { Art, Hidden, Line, Tint } from "./Pen";

const BLACK = "var(--color-ink)";
const HALO = 3.6;

// The markers of the exam's question list, drawn around 0,0.
const MARKER = {
  up: "M-30-10C-20-18-10-26 0-34c10 8 20 16 30 24 1 14 1 28 0 42-20 1-40 1-60 0-1-14-1-28 0-42z",
  down: "M-30-32c20-1 40-1 60 0 1 14 1 28 0 42C20 18 10 26 0 34-10 26-20 18-30 10c-1-14-1-28 0-42z",
  round: "M28-14C18-36-14-38-28-16-42 10-20 36 4 33 30 30 40 6 28-14z",
  square: "M-29-30c19-1 39-1 58 0 1 20 1 40 0 60-19 1-39 1-58 0-1-20-1-40 0-60z",
};

function Scene({ children }) {
  return (
    <Art box="0 0 560 345">
      <g strokeWidth="2.8">{children}</g>
    </Art>
  );
}

/** Wraps a mascot so it pops in once the scene has begun. */
function Enter({ children }) {
  return <g className="m-enter">{children}</g>;
}

/** 1. Trying out the exam screen: one poke at the green button. */
export function ExamScreen() {
  const list = [
    ["up", "lime", 350, 186],
    ["round", "lilac", 386, 186],
    ["down", "sun", 422, 186],
    ["square", null, 350, 222],
    ["square", null, 386, 222],
  ];
  return (
    <Scene>
      <g className="boil">
        <g transform="translate(-18 22) scale(.84)" strokeWidth="3.3">
          <Line i={0} t={900} fill={BLACK} d="M40 70C150 64 300 66 436 68c8 0 12 5 12 12 2 68 1 138-1 206 0 8-5 12-12 12-132 3-262 3-394 0-8 0-12-5-12-12-3-68-3-138-1-206 0-6 5-10 12-10z" />
          <Line i={3} d="M207 300c-2 16-5 28-9 40M273 300c2 16 4 28 8 40M160 343c54-5 108-5 160 0" />
          <Line i={2} t={600} d="M29 100C170 97 310 98 448 100" />
          <Line i={3} t={500} d="M322 101c1 66 1 132 0 198" />
          <Tint i={5} color="sun" d="M50 115h58v22H50z" />
          <Line i={4} d="M47 112c20-1 40-1 60 0 1 8 1 15 0 22-20 1-40 1-60 0-1-7-1-14 0-22z" />
          <Line i={5} d="M232 124c22-1 44-1 66 0" />
          <Line i={6} t={600} d="M48 156c74-2 150-2 248 0M48 174c60-2 120-2 190 0" />
          <Line i={7} t={700} d="M49 194c42-2 84-2 126 0 1 27 1 54 0 82-42 2-84 2-126 0-1-28-1-55 0-82z" />
          <Tint i={9} color="lilac" d="M52 273c14-20 26-36 40-50 12 12 22 26 32 38 8-8 14-14 22-20 10 10 18 20 26 32z" />
          <Line i={8} d="M50 272c14-20 27-37 41-50 12 12 22 25 33 38 7-8 14-14 22-19 10 9 19 19 28 31M152 207a8 8 0 1 1-.1 0" />
          <Line i={9} d="M194 206c32-1 64-1 98 0M194 224c24-1 48-1 76 0M194 242c30-1 60-1 90 0" />
          <Line i={6} d="M350 117a8 8 0 1 1-.1 0M337 148c2-16 24-17 27 0M378 128c18-1 36-1 54 0M378 142c10-1 22-1 34 0" />
          {list.map(([shape, color, x, y], n) => (
            <g key={n} transform={`translate(${x} ${y}) scale(.42)`}>
              {color && <Tint i={10 + n} color={color} d={MARKER[shape]} />}
              <Line i={7 + n} strokeWidth="6" d={MARKER[shape]} />
            </g>
          ))}
          <Tint i={11} color="lime" d="M339 254h94v26h-94z" />
          <Line i={10} d="M336 251c32-1 64-1 96 0 1 9 1 18 0 26-32 1-64 1-96 0-1-8-1-17 0-26z" />
        </g>
        <Line i={4} t={700} d="M4 330c180-4 370-3 552 0" />
        <g style={{ "--d": "1300ms" }} className="text-sun">
          <Line i={0} t={420} d="M222 26c22 0 38 10 42 36" />
          <Line i={3} t={220} d="M254 52c4 4 7 8 11 12 3-5 6-10 8-16" />
        </g>
      </g>
      <Note x={22} y={14} rot={-4} scale={0.98} delay={700}>
        meet the screen!
      </Note>
      <circle className="sk-ping" cx="322" cy="244" r="20" stroke="var(--color-sun)" strokeWidth="4" />
      <Enter>
        <MascotFigure
          x={335}
          y={104}
          scale={0.84}
          halo={HALO}
          look={[-3.6, 1]}
          move="tap"
          arms={{ l: { angles: [174, 178, 178], hand: "point", flip: true, size: [24, 18] } }}
        />
      </Enter>
    </Scene>
  );
}

// One chair, used twice: as it was asked, and with a twist.
function Chair({ from, seat }) {
  return (
    <>
      <Tint i={from + 5} color={seat} d="M97 167c15-2 30-3 45-2 7 5 14 11 20 17-17 2-34 3-49 3-6-6-11-12-16-18z" />
      <Line i={from} d="M92 104c2 36 3 72 4 112" />
      <Line i={from + 1} d="M136 102c2 20 3 40 4 60" />
      <Line i={from + 1} d="M92 105c14-3 30-4 44-3M93 122c14-2 28-3 44-3M94 139c14-2 29-3 45-3" />
      <Line i={from + 3} d="M95 164c15-2 30-3 45-2 7 5 14 11 20 17-17 2-34 3-49 3-6-6-11-12-16-18z" />
      <Line i={from + 4} d="M112 184c1 16 1 31 0 46M159 181c1 15 1 30 1 46M140 184c1 10 1 20 1 30" />
    </>
  );
}

/** 2. Standing on past papers, giving an old question a twist. */
export function QuestionTwist() {
  return (
    <Scene>
      <g className="boil">
        <g transform="translate(-28 -34) scale(.8)" strokeWidth="3.4">
          <g transform="rotate(-5 125 170)">
            <Line i={0} t={800} fill={BLACK} d="M44 76c52-4 104-6 158-6 4 64 5 130 4 196-52 4-106 5-160 4-4-64-5-130-2-194z" />
            <Tint i={3} color="sun" d="M100 62l48-4 2 18-48 4z" />
            <g transform="translate(0 6)">
              <Chair from={2} seat="sun" />
            </g>
            <Line i={5} d="M66 252c36-2 72-3 112-3" />
          </g>
        </g>
        <g transform="translate(-86 -54) scale(.98)">
          <g transform="rotate(4 330 230)">
            <Line i={5} t={900} fill={BLACK} d="M232 108c64-4 128-4 192-2 5 80 5 158 3 238-64 4-128 5-194 3-4-80-5-158-1-239z" />
            <Tint i={8} color="lilac" d="M304 96l50-2 1 19-50 2z" />
            <g transform="translate(160 20) scale(1.2)" strokeWidth="2.4">
              <g className="sk-rocker">
                <Chair from={8} seat="lime" />
                <Line i={12} t={600} d="M76 199c20 22 66 24 90 0M90 213c18 24 70 26 94-2" />
              </g>
            </g>
            <Line className="pen-line sk-rewrite" i={14} t={900} d="M256 318c44-2 90-3 140-3" />
          </g>
        </g>
        <g style={{ "--d": "1000ms" }} className="text-sun">
          <Line i={0} t={500} d="M62 232c0 34 30 48 64 36" />
          <Line i={3} t={220} d="M114 260c5 2 9 5 13 7-3 5-5 9-9 14" />
        </g>
        {/* The stack of past papers */}
        {["2024", "2025", "2026"].map((year, n) => (
          <g key={year} transform={`translate(${[346, 354, 340][n]} ${326 - n * 23})`}>
            <Line i={2 + n} fill={BLACK} d="M0-11C56-13 112-13 168-11 170-4 170 4 168 11 112 12 56 13 0 11-6 6-6-6 0-11z" />
            <Line i={4 + n} strokeWidth="1.6" d="M66-3c30-1 60-1 94 0M66 4c30-1 60-1 94 0" />
          </g>
        ))}
      </g>
      {["2024", "2025", "2026"].map((year, n) => (
        <Note key={year} x={[350, 358, 344][n]} y={316 - n * 23} scale={0.82} color="#fff" delay={700 + n * 200}>
          {year}
        </Note>
      ))}
      <Note x={4} y={196} rot={-4} scale={0.82} delay={700}>
        asked before
      </Note>
      <Note x={156} y={10} rot={-2} scale={1.05} delay={1200}>
        now with a twist!
      </Note>
      <Enter>
        <MascotFigure
          x={322}
          y={52}
          scale={0.8}
          halo={HALO}
          look={[-3.4, 3]}
          move="draw"
          arms={{ l: { angles: [158, 166, 168], hand: "grip", flip: true, size: [22, 15], holds: pencil } }}
        />
      </Enter>
    </Scene>
  );
}

const stopwatch = (halo) => (
  <g transform="translate(40 4) rotate(70)">
    {halo ? (
      <path d="M0-30a30 30 0 1 1-.1 0M0-30V-42M-8-42H8" fill="#fff" stroke="#fff" strokeWidth={5 + halo * 2} />
    ) : (
      <g stroke="var(--color-ink)" strokeWidth="4.4">
        <path d="M0-30V-40M-8-42H8M21-24L27-30" />
        <circle r="30" fill="#fff" />
        <path stroke="none" fill="var(--color-sun)" d="M0 0V-24A24 24 0 0 1 20.8 12z" />
        <path strokeWidth="3" d="M0-24v4M24 0h-4M0 24v-4M-24 0h4" />
        <g className="sk-hand">
          <path d="M0 0V-17" />
        </g>
        <circle r="2.4" fill="var(--color-ink)" />
      </g>
    )}
  </g>
);

/** 3. Racing the clock along a ruler. The countdown really counts. */
export function RunningClock() {
  return (
    <Scene>
      <g className="boil">
        <g className="sk-dash">
          <Line i={3} d="M120 178c34-1 70-1 106 0" />
          <Line i={4} d="M54 218c50-1 100-1 154 0" />
          <Line i={5} d="M142 258c24-1 46-1 70 0" />
        </g>
        <Line i={0} t={900} d="M4 318c184-3 368-3 552 0" />
        <svg x="4" y="316" width="552" height="28" viewBox="0 0 552 28" className="pen-tint" style={{ "--i": 4 }}>
          <g className="sk-road">
            {Array.from({ length: 37 }, (_, n) => (
              <path key={n} d={`M${n * 18 + 4} 3v${n % 5 === 0 ? 19 : 10}`} />
            ))}
          </g>
        </svg>
      </g>
      <Countdown x={6} y={46} />
      <Note x={26} y={118} rot={-4} scale={1.05} delay={900}>
        keep pace!
      </Note>
      <Enter>
        <g className="m-sprint">
          <MascotFigure
            pose="run"
            x={244}
            y={86}
            scale={0.84}
            tilt={7}
            halo={HALO}
            look={[3.4, -2.6]}
            arms={{ r: { angles: [-28, -66, -70], hand: "grip", size: [16, 13], holds: stopwatch } }}
          />
        </g>
      </Enter>
    </Scene>
  );
}

// 2:00:00 and counting. Only the digits that change are written again.
function Countdown({ x, y }) {
  const [left, setLeft] = useState(7200);
  useEffect(() => {
    const timer = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 7200)), 1000);
    return () => clearInterval(timer);
  }, []);

  const two = (n) => String(n).padStart(2, "0");
  const text = `${Math.floor(left / 3600)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`;
  const place = [0, 32, 56, 92, 128, 152, 188];
  return [...text].map((ch, n) => (
    <Note key={`${n}${ch}`} x={x + place[n]} y={y} scale={2.6} color="#fff">
      {ch}
    </Note>
  ));
}

/** 4. Hopping through the question list: not seen, later, skipped, and the
    last one is attempted as the mascot lands on it. */
export function QuestionTrail() {
  const stops = [
    ["square", null, 74, 268, "1"],
    ["round", "lilac", 205, 230, "2"],
    ["down", "sun", 338, 256, "3"],
    ["up", "solved", 474, 198, "4"],
  ];
  return (
    <Scene>
      <g className="boil">
        <g className="sk-flow">
          <Hidden i={2} strokeWidth="2.4" d="M84 216C108 108 182 100 200 172M211 172C238 92 322 100 335 204M348 202C366 74 452 62 471 148" />
        </g>
        {stops.map(([shape, color, x, y, label], n) => (
          <g key={label} transform={`translate(${x} ${y}) scale(1.45)`} strokeWidth="2">
            <Tint i={0} color="ink" d={MARKER[shape]} />
            {color && color !== "solved" && <Tint i={2 + n * 2} color={color} transform="translate(3 3)" d={MARKER[shape]} />}
            {color === "solved" && <path className="sk-solved" transform="translate(3 3)" d={MARKER[shape]} fill="var(--color-lime)" stroke="none" />}
            <Line i={n * 2} t={600} d={MARKER[shape]} />
          </g>
        ))}
      </g>
      {stops.map(([, color, x, y, label], n) => (
        <Note key={label} x={x - (n ? 13 : 7)} y={y - 16} scale={1.85} color={color === "lilac" || color === "sun" ? BLACK : "#fff"} delay={300 + n * 220}>
          {label}
        </Note>
      ))}
      {/* The 4 turns black once its marker is green */}
      <g className="sk-solved">
        <Note x={461} y={182} scale={1.85} color={BLACK} delay={960}>
          4
        </Note>
      </g>
      <Note x={22} y={320} rot={-2} delay={700}>
        not seen
      </Note>
      <Note x={181} y={286} rot={-3} delay={850}>
        later
      </Note>
      <Note x={292} y={311} rot={2} delay={1000}>
        skipped
      </Note>
      {/* Written as the mascot lands (63% of .m-course) */}
      <Note x={413} y={251} rot={-2} delay={5350}>
        attempted!
      </Note>
      <Enter>
        <g className="m-course">
          <MascotFigure
            scale={0.7}
            halo={4}
            look={[3, 2]}
            move="hop"
            arms={{ l: { angles: [128, 100, 100], hand: "open", flip: true }, r: { angles: [52, 80, 80], hand: "open" } }}
          />
        </g>
      </Enter>
    </Scene>
  );
}
