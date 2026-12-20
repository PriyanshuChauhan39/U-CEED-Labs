"use client";

// GetReady — the loading screen between choosing a paper and signing in.
// A sheet rises over the whole window and shows one tip at a time (texts:
// data/getReady.js) while a pencil draws the loading bar along a ruler.
// A line under the bar says what is being prepared. Behind it all, the graph
// paper fills up with tiles, as high as the percentage (FillingSheet.js).
// At 100% everything but "all the best!" and the mascot leaves (Finale.js),
// then the sheet lifts away from the sign-in screen.
//
//   onStart  the sheet begins to lift: put the next screen underneath
//   onBack   back to choosing a paper; the sheet slides down first
//   onDone   the sheet is gone: remove this screen
//
// It waits while the browser tab is hidden.

import { useEffect, useEffectEvent, useRef, useState } from "react";
import Action from "@/components/site/Action";
import Heading from "@/components/site/Heading";
import { H1 } from "@/components/site/styles";
import BoilFilters from "@/components/sketch/BoilFilters";
import Sketch from "@/components/sketch/Sketch";
import { FINISH_SECONDS, STATUS, TIPS, TIP_SECONDS } from "@/data/getReady";
import FillingSheet from "./FillingSheet";
import Finale from "./Finale";
import { KIT } from "./kit";
import RulerProgress from "./RulerProgress";

const GROUND = { sun: "bg-sun", lilac: "bg-lilac", lime: "bg-lime", paper: "bg-paper" };
const LIFT_MS = 750; // same as .ready-sheet in globals.css
const CLOSE_MS = 400; // same as .ready-sheet.is-closing in globals.css
const TICK_MS = 100; // same as .ready-step in globals.css
const TIP_MS = TIP_SECONDS * 1000;
const TIPS_MS = TIPS.length * TIP_MS;
const TOTAL_MS = TIPS_MS + FINISH_SECONDS * 1000;

// The percentage starts slowly and races at the end, about four times as
// fast as at the start. `time` and the result both run from 0 to 1.
const speedUp = (time) => 0.4 * time + 0.6 * time ** 2.4;

export default function GetReady({ paper, onStart, onBack, onDone }) {
  const [elapsed, setElapsed] = useState(0);
  const [isClosing, setIsClosing] = useState(false); // "Back" was pressed
  const sheet = useRef(null);
  const index = Math.floor(elapsed / TIP_MS); // which tip
  const finished = elapsed >= TIPS_MS;
  const lifting = elapsed >= TOTAL_MS;
  const tip = TIPS[index];
  const time = Math.min(1, elapsed / TIPS_MS);
  const progress = speedUp(time);
  const status = STATUS[Math.min(STATUS.length - 1, Math.floor(time * STATUS.length))].replace(/{(\w+)}/g, (_, name) => paper[name]);

  const start = useEffectEvent(() => onStart());
  const back = useEffectEvent(() => onBack());
  const done = useEffectEvent(() => onDone());

  // Also at 100%, when the Back button leaves
  useEffect(() => sheet.current?.focus({ preventScroll: true }), [finished]);

  // The clock of this screen. It only runs while someone can see it.
  useEffect(() => {
    if (lifting || isClosing) return;
    const id = setInterval(() => {
      if (!document.hidden) setElapsed((ms) => ms + TICK_MS);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [lifting, isClosing]);

  useEffect(() => {
    if (!isClosing) return;
    const id = setTimeout(() => back(), CLOSE_MS);
    return () => clearTimeout(id);
  }, [isClosing]);

  useEffect(() => {
    if (!lifting) return;
    start();
    const id = setTimeout(() => done(), LIFT_MS);
    return () => clearTimeout(id);
  }, [lifting]);

  const Drawing = tip && KIT[tip.drawing];

  return (
    <div
      ref={sheet}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Getting ready for the examination"
      className={`ready-sheet font-body fixed inset-0 z-50 flex flex-col overflow-hidden outline-none transition-colors duration-700 ${lifting ? "is-lifting" : isClosing ? "is-closing" : ""} ${
        finished ? "bg-ink text-white" : `${GROUND[tip.ground]} text-ink`
      }`}
    >
      <div className="relative isolate flex min-h-0 flex-1 flex-col">
        <FillingSheet progress={progress} ground={finished ? "ink" : tip.ground} />
        <BoilFilters />

        {!finished && (
          <Action
            chevron="back"
            size="tertiary"
            data-quiet
            tone="outline"
            aria-label="Back to choosing a paper"
            onClick={() => setIsClosing(true)}
            className="!absolute top-6 left-8 z-10 phone:top-3.5 phone:left-4 [@media(max-height:480px)]:top-2"
          >
            Back
          </Action>
        )}
        <p className={`pt-9 text-center text-detail font-bold phone:pt-6 [@media(max-height:480px)]:pt-4 ${finished ? "invisible" : ""}`}>
          <span data-quiet={!finished || undefined}>{paper.paper}</span>
        </p>

        <div aria-live="polite" className="flex min-h-0 flex-1 flex-col items-center justify-center px-gutter text-center">
          {finished ? (
            <Finale seconds={(elapsed - TIPS_MS) / 1000} />
          ) : (
            // A new key per tip: the drawing starts again on a fresh page.
            <div key={index} className="flex min-h-0 flex-col items-center">
              {/* The width is written out: left to aspect-ratio, Safari puts the
                  drawing too far left. */}
              <div data-quiet className="[--tall:min(30svh,280px)] tablet:[--tall:min(26svh,210px)] phone:[--tall:min(22svh,170px)] [@media(max-height:480px)]:[--tall:22svh]">
                <Sketch className="h-(--tall) w-[calc(var(--tall)*200/210)]">
                  <Drawing />
                </Sketch>
              </div>
              <p data-quiet className={`${H1} rise mt-8 phone:mt-5 [@media(max-height:480px)]:mt-3`} style={{ "--d": "120ms" }}>
                <Heading lead={tip.lead} rest={tip.rest} />
              </p>
              <p data-quiet className="rise mt-4 max-w-[38ch] text-body phone:mt-2.5 leading-[1.6] text-balance [@media(max-height:480px)]:mt-2 [@media(max-height:480px)]:max-w-none" style={{ "--d": "220ms" }}>
                {tip.text}
              </p>
            </div>
          )}
        </div>

        <RulerProgress percent={progress * 100} rush={time} status={status} done={finished} />
      </div>
    </div>
  );
}
