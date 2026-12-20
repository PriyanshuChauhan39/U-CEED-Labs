// The creator's path in four stops, with an arrow from each to the next.
// Centred below 1024px, like the words around it (AboutPage.js).
// Words: ABOUT.creator.journey in src/data/site.js.

import { Art, Line } from "@/components/sketch/Pen";
import Sketch from "@/components/sketch/Sketch";
import { DETAIL } from "@/components/site/styles";

const SUN = "var(--color-sun)";
const ORANGE = "var(--color-orange)";
const LIME = "var(--color-lime)";

// Each in a 64 × 64 box.
const ICONS = [
  // Computer science: a laptop
  <>
    <Line i={0} fill={LIME} d="M13 14c13-1 26-1 38 0v27c-13 1-25 1-38 0z" />
    <Line i={2} fill="#fff" d="M5 49c18-1 36-1 54 0l-4 6H9z" />
    <Line i={3} d="M26 22l-6 6 6 5M38 22l6 6-6 5" />
  </>,
  // Design: a pencil and a set square
  <>
    <Line i={0} fill={SUN} d="M10 54V14l40 40zM20 45h9l-9-9z" />
    <Line i={2} fill={ORANGE} d="M27 25L45 7l10 10-18 18-13 3z" />
    <Line i={3} d="M40 12l10 10" />
  </>,
  // Teaching: a video
  <>
    <Line i={0} fill={ORANGE} d="M8 16c16-2 32-2 48 0 1 11 1 21 0 32-16 2-32 2-48 0-1-11-1-21 0-32z" />
    <Line i={2} fill="#fff" d="M27 23l14 9-14 9z" />
  </>,
  // U/CEED Labs: a marker of the question list, ticked
  <>
    <Line i={0} fill="var(--color-green)" d="M32 7c8 6 15 12 22 18 1 10 1 20 0 31-15 1-29 1-44 0-1-10-1-20 0-31 7-6 14-12 22-18z" />
    <Line i={2} stroke="#fff" strokeWidth="5" d="M22 37l8 8 13-16" />
  </>,
];

export default function Journey({ stops }) {
  return (
    <ol className="grid grid-cols-2 gap-x-6 gap-y-5 max-lg:mx-auto max-lg:max-w-[560px] sm:flex sm:gap-x-3">
      {stops.map((stop, i) => (
        <li key={stop} className="sm:flex-1">
          <div className="relative flex items-center gap-3 max-lg:justify-center">
            <Sketch boil={false} delay={200 + i * 250} className="w-[44px] shrink-0 tablet:w-[36px]">
              <Art box="0 0 64 64">
                <g strokeWidth="2.8">{ICONS[i]}</g>
              </Art>
            </Sketch>
            {i < stops.length - 1 && (
              <Sketch boil={false} delay={350 + i * 250} className="w-10 tablet:w-7 max-lg:absolute max-lg:left-[calc(100%+6px)] max-lg:-translate-x-1/2 max-sm:hidden">
                <Art box="0 0 48 20">
                  <Line t={300} d="M3 11c13-3 27-3 41-1M36 3l8 7-9 7" />
                </Art>
              </Sketch>
            )}
          </div>
          <p className={`${DETAIL} mt-2.5 max-w-[11em] max-lg:mx-auto phone:mt-2 phone:max-w-[9.5em] font-bold text-balance`}>{stop}</p>
        </li>
      ))}
    </ol>
  );
}
