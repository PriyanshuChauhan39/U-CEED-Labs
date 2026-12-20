"use client";

// The loading bar, drawn like on an exam desk: Chilka, the mascot, runs
// along the edge of a ruler with a big pencil and draws a line behind it.
// The percentage travels along on the ruler.
// Towards the end everything hurries: Chilka runs faster, small speed lines
// follow, the line gets looser and the number grows. At 100% Chilka lets go
// and leaps away (Finale.js); ruler and pencil sink out of the screen.
//   percent  0–100
//   rush     0–1, how much of a hurry it is in
//   status   what is happening right now, written under the ruler

import { useEffect, useRef } from "react";
import { MascotFigure } from "@/components/mascot/Mascot";
import { bigPencil } from "@/components/mascot/props";

const MARKS = 50; // small lines on the ruler; every fifth one is longer

// Where the pencil's tip is in the drawing: --tip-x, --tip-y in globals.css
const HOLDS = { hand: "grip", size: [16, 14], holds: bigPencil };
const DRAWS = { pose: "run", move: "shove", tilt: 6, look: [3.6, 2.4], arms: { r: { ...HOLDS, angles: [20, 8, 4] } } };

// Calm in the first half, then growing: 0 to 1
const late = (rush) => Math.max(0, (rush - 0.4) / 0.6);

export default function RulerProgress({ percent, rush, status, done }) {
  const ref = useRef(null);
  const tempo = done ? 1 : Math.round((0.6 + 2 * rush ** 1.6) * 10) / 10;
  const hurry = done ? 0 : late(rush);

  // The scribbling and the three dots run at this tempo
  useEffect(() => {
    for (const a of ref.current.getAnimations({ subtree: true }))
      if (/^(ready-(pencil|whoosh|dots)|m-(thigh|shin|swing))$|^ready-dots/.test(a.animationName)) a.updatePlaybackRate(tempo);
  }, [tempo, status]);

  return (
    <div ref={ref} className={`ready-ruler mx-auto w-full max-w-[720px] px-9 pt-16 pb-14 tablet:max-w-[calc(480px+2*var(--spacing-gutter))] tablet:px-gutter phone:px-12 phone:pt-14 phone:pb-9 [@media(max-height:480px)]:pt-12 [@media(max-height:480px)]:pb-4 ${done ? "is-done" : ""}`}>
      <div
        data-quiet
        role="progressbar"
        aria-label="Getting ready"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-[46px] rounded-[7px] tablet:h-[40px] phone:h-[36px] border-2 border-ink bg-white text-ink"
      >
        <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-3 w-full tablet:h-2.5" stroke="currentColor">
          {Array.from({ length: MARKS - 1 }, (_, i) => (
            <path key={i} vectorEffect="non-scaling-stroke" strokeWidth="1.4" d={`M${((i + 1) * 100) / MARKS} 0V${(i + 1) % 5 ? 5 : 10}`} />
          ))}
        </svg>
        <span aria-hidden="true" className="absolute inset-x-2.5 bottom-1.5 block phone:inset-x-2 phone:bottom-[5px]">
          <span className="ready-step block w-fit text-body leading-none font-bold tabular-nums" style={{ marginLeft: `${percent}%`, transform: `translateX(-${percent}%)` }}>
            <span className="ready-grow block" style={{ scale: 1 + 0.3 * rush, transformOrigin: `${percent}% 100%` }}>
              {Math.round(percent)}%
            </span>
          </span>
        </span>

        {/* The line so far, and Chilka at its end */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 12"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          className={`ready-step absolute inset-x-0 -top-[13px] h-3 w-full ${done ? "text-white" : ""}`}
          style={{ clipPath: `inset(-6px ${100 - percent}% -6px -6px)` }}
        >
          <path vectorEffect="non-scaling-stroke" strokeWidth="5" d="M2 6.6C50 5.6 90 7 140 6.4S220 5.6 264 6.8 326 7.8 356 5.6 398 4.2 424 7 462 9 484 5 516 3 534 7.4 560 9.6 574 5 592 3.6 598 6" />
        </svg>
        <div aria-hidden="true" data-quiet={!done || undefined} className="ready-step ready-chilka pointer-events-none absolute -top-[7px]" style={{ left: `${percent}%` }}>
          <svg viewBox="0 0 282 298" className="block w-full overflow-visible">
            {hurry > 0 && (
              <path
                className="ready-whoosh"
                d={`M22 92h${-20 - 60 * hurry}M34 142h${-30 - 100 * hurry}M62 192h${-20 - 70 * hurry}`}
                opacity={Math.min(1, hurry * 2.5)}
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
            {done ? <g transform="translate(217 162) rotate(10)" strokeLinecap="round" strokeLinejoin="round">{bigPencil(0)}</g> : <MascotFigure {...DRAWS} />}
          </svg>
        </div>
      </div>

      <p key={status} className="rise mt-5 text-center text-body leading-[1.3] font-bold phone:-mx-8 phone:mt-3.5 [@media(max-height:480px)]:mt-3">
        <span data-quiet>
          {status}
          {!done && (
            <span aria-hidden="true" className="ready-dots">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          )}
        </span>
      </p>
    </div>
  );
}
