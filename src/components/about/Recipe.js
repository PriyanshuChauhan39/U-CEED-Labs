// The picture of the About page's opening: a sum of three drawings that
// answers "What is U/CEED Labs?". Paper + clock + home = exam day.
// Words: ABOUT.what in src/data/site.js. They are drawn one after another.

import { MascotFigure } from "@/components/mascot/Mascot";
import { Art, Line } from "@/components/sketch/Pen";
import Sketch from "@/components/sketch/Sketch";
import { H4 } from "@/components/site/styles";

const BLUE = "var(--color-blue)";
const ORANGE = "var(--color-orange)";
const SUN = "var(--color-sun)";
const LILAC = "var(--color-lilac)";
const LIME = "var(--color-lime)";
const PINK = "var(--color-pink)";
const GREEN = "var(--color-green)";

const DRAWINGS = [Paper, Clock, Home];
const STEP = 450; // ms between two drawings

export default function Recipe({ parts, result }) {
  return (
    <div className="flex flex-col items-center gap-x-5 gap-y-5 lg:flex-row lg:items-end lg:justify-center lg:gap-x-8">
      <div className="flex w-full items-end justify-center gap-x-8 tablet:gap-x-5 phone:gap-x-3 lg:w-auto">
        {parts.map((part, i) => {
          const Drawing = DRAWINGS[i];
          return (
            <div key={part} className="contents">
              {i > 0 && <Sign delay={i * STEP} plus />}
              <Item label={part} labelClass={H4} delay={200 + i * STEP} className="art-118">
                <Drawing />
              </Item>
            </div>
          );
        })}
      </div>
      <Sign delay={3 * STEP} className="max-lg:hidden" />
      <Item label={result} labelClass={`${H4} max-lg:min-h-0 whitespace-nowrap`} delay={200 + 3 * STEP} className="art-170 shrink-0">
        <Ready />
      </Item>
    </div>
  );
}

function Item({ label, labelClass, delay, className, children }) {
  return (
    <div className={`text-center ${className}`}>
      <Sketch boil={false} delay={delay}>
        {children}
      </Sketch>
      {/* Two lines for every label, so the drawings share one ground line */}
      <p className={`${labelClass} rise mt-4 flex min-h-[2.5em] tablet:mt-3 justify-center`} style={{ "--d": `${delay}ms` }}>
        <span className="sm:whitespace-nowrap">{label}</span>
      </p>
    </div>
  );
}

/** + or =, level with the middle of the drawings. */
function Sign({ delay, plus, className = "" }) {
  return (
    <Sketch boil={false} delay={delay} className={`mb-[calc(16px+2.5*var(--text-h4)+43px*var(--art))] art-24 shrink-0 tablet:mb-[calc(12px+2.5*var(--text-h4)+43px*var(--art))] ${className}`}>
      <Art box="0 0 30 30">
        <g strokeWidth="4.5">
          <Line t={300} d={plus ? "M15 3c1 8 0 16 0 24M3 15c8-1 16 0 24 0" : "M3 10c8-1 16 0 24 0M3 20c8 0 16-1 24 0"} />
        </g>
      </Art>
    </Sketch>
  );
}

/* ─── The drawings, all standing on the bottom of their box ─── */

function Paper() {
  return (
    <Art box="0 0 170 160">
      <g strokeWidth="3.4">
        <Line i={0} t={700} fill={LILAC} d="M44 22l96-9c5 45 8 90 10 136l-98 8C49 112 46 67 44 22z" />
        <Line i={1} t={700} fill="#fff" d="M24 18c33-4 66-5 98-5 3 47 4 94 4 142-33 3-66 3-98 2-3-46-5-93-4-139z" />
        <Line i={3} fill={SUN} d="M38 31c15-1 30-2 46-2v14c-15 0-30 1-45 2z" />
        <Line i={4} d="M39 59c24-2 48-2 71-2M40 73c17-1 34-1 51-1" />
        <Line i={5} fill={LIME} d="M41 91c23-2 46-2 70-2 1 17 1 34 1 51-23 1-47 2-70 1-1-17-1-33-1-50z" />
        <Line i={6} fill="#fff" d="M53 119h46c-4 8-9 13-13 15H66c-5-3-9-8-13-15zM75 118V98l-15 20M75 99c6 6 11 12 16 19" />
        <Line i={7} fill={ORANGE} d="M103 126l38-53 13 9-38 53-16 7z" />
        <Line i={8} fill="#fdd9a0" d="M103 126l13 9-16 7z" />
      </g>
    </Art>
  );
}

function Clock() {
  return (
    <Art box="0 0 170 160">
      <g strokeWidth="3.4">
        <Line i={1} strokeWidth="8" d="M45 141l-12 16M125 141l12 16" />
        <Line i={2} fill={ORANGE} d="M27 54C17 32 38 12 61 22zM143 54c10-22-11-42-34-32z" />
        <Line i={2} strokeWidth="6" d="M85 24V12M76 10h18" />
        <Line i={0} t={900} fill={LIME} d="M85 24a64 64 0 1 1-.1 0" />
        <Line i={3} t={700} fill="#fff" d="M85 37a51 51 0 1 1-.1 0" />
        <Line i={4} d="M85 45v7M85 124v7M42 88h7M121 88h7" />
        <Line i={6} strokeWidth="6" d="M85 88l20 13" />
        <g className="recipe-hand">
          <Line i={5} strokeWidth="4.5" d="M85 88V57" />
        </g>
        <circle cx="85" cy="88" r="5" fill="currentColor" stroke="none" className="pen-tint" style={{ "--i": 6 }} />
      </g>
    </Art>
  );
}

function Home() {
  return (
    <Art box="0 0 170 160">
      <g strokeWidth="3.4">
        <Line i={2} fill={ORANGE} d="M113 47V19h18v44z" />
        <Line i={0} t={700} fill={PINK} d="M30 72c36-2 73-2 110 0 1 28 1 57 0 85-37 1-74 1-110 0-1-28-1-57 0-85z" />
        <Line i={1} t={700} fill={BLUE} d="M12 78C35 54 60 31 85 10c26 21 50 44 73 68-49 3-98 3-146 0z" />
        <Line i={4} fill={SUN} d="M46 92c13-1 26-1 39 0v36c-13 1-26 1-39 0z" />
        <Line i={5} d="M65 92v37M46 110h39" />
        <Line i={4} fill={GREEN} d="M101 158v-58c8-5 17-5 25 0v58z" />
        <Line i={6} strokeWidth="6" d="M119 130v.1" />
        <Line i={6} fill="#fff" d="M85 41a10 10 0 1 1-.1 0" />
      </g>
    </Art>
  );
}

/** Chilka, ready. */
function Ready() {
  return (
    <Art box="0 0 282 268">
      <MascotFigure pose="thumbsUp" x={14} y={18} scale={0.93} />
    </Art>
  );
}
