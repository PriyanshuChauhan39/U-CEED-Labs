"use client";

// Chilka, the mascot, coming out from behind an examination card. Place it in
// the card's `relative isolate` box; the card itself needs a z-index of 1.
// On wide screens it stands next to the card, its feet level with the card's
// bottom edge. Smaller screens have no room there: it looks over the top.
//   exam   "UCEED" or "CEED": whose entrances it uses (peekActs.js)
//   visit  0, 1, 2…: how often the card was picked. Every visit brings the
//          next entrance; -1 means not yet
//   mood   "" gone, "hold" next to the card, "cheer" also with a thumb up
//   side   "left" or "right", the outer side of the card
//   says   one or two short lines
// Sizes and movement: "Chilka behind the cards" in globals.css.

import { useEffect, useState } from "react";
import { ACTS } from "./peekActs";
import Mascot from "@/components/mascot/Mascot";
import Handwriting from "@/components/sketch/Handwriting";

export default function Peek({ visit, ...props }) {
  return visit < 0 ? null : <Visit key={visit} visit={visit} {...props} />;
}

const LEGS = { l: { angles: [105.5, 105.5, 0], foot: "left" }, r: { angles: [74.5, 74.5, 0], foot: "right" } };
const DOWN = { l: { angles: [140, 95, 90], hand: "fist", size: [20, 24] }, r: { angles: [35, 86, 90], hand: "fist", size: [26, 34] } };
const HOLDING = { arms: DOWN, legs: LEGS, move: "idle" };

function Visit({ exam, visit, mood, side, says }) {
  const act = ACTS[exam][visit % ACTS[exam].length];
  const [isThere, setThere] = useState(false);
  const isWanted = Boolean(mood);
  const phase = !isThere ? "enter" : isWanted ? "stay" : "leave";

  // Not wanted any more while still on its way: it fades out (data-faded).
  useEffect(() => {
    if (!isWanted) return;
    const matches = (query) => window.matchMedia(query).matches;
    const ms = matches("(prefers-reduced-motion: reduce)") ? 0 : matches("(width >= 76rem)") ? act.ms : 750;
    const timer = setTimeout(() => setThere(true), ms);
    return () => clearTimeout(timer);
  }, [act, isWanted]);

  // The drawing walks to the right: mirrored on the left, or on its way back.
  const { inward, ...figure } =
    phase === "enter" ? act.coming : phase === "leave" ? LEAVING[act.out] : mood === "cheer" ? { pose: "thumbsUp" } : act.there;
  const flip = (side === "left") !== Boolean(inward);

  return (
    <div
      aria-hidden="true"
      className="peek"
      data-side={side}
      data-act={act.name}
      data-small={act.small}
      data-out={act.out}
      data-phase={phase}
      data-faded={!isThere && !isWanted ? "" : undefined}
      data-mood={mood}
      style={{ "--ms": `${act.ms}ms` }}
    >
      <div className="peek-stage">
        <div className="peek-travel">
          <svg viewBox="0 0 282 298" className="absolute inset-0 overflow-visible">
            <ellipse className="peek-shadow" cx="132" cy="262" rx="88" ry="7" />
            <ellipse className="peek-hole" cx="132" cy="264" rx="92" ry="10" />
          </svg>
          <div className="peek-clip">
            <div className="peek-lift">
              {act.name === "umbrella" && phase !== "leave" && <Umbrella flip={side === "left"} />}
              <Mascot shadow={false} flip={flip} {...figure} />
            </div>
          </div>
        </div>
      </div>

      <div className="peek-body">
        <Mascot shadow={false} pose={HOLDING} look={[side === "left" ? 2.5 : -2.5, 1.5]} />
      </div>
      <svg viewBox="0 0 282 298" className="peek-hands overflow-visible" fill="#fff" stroke="var(--color-ink)" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
        <Fingers x={56} />
        <Fingers x={231} />
      </svg>

      {phase === "stay" && (
        <div key={says.join()} className="says peek-says is-drawn">
          {says.map((line, i) => (
            <Handwriting key={line} size="var(--say)" startAt={i * 14}>
              {line}
            </Handwriting>
          ))}
        </div>
      )}
    </div>
  );
}

const LEAVING = {
  dash: { pose: "run", look: [3, 0], inward: true },
  away: { pose: "run", look: [3, 0] },
  sink: { pose: "jump", move: "idle", look: [0, 3] },
};

/** Four fingers curled over the top of the card (y = 166 in the drawing). */
function Fingers({ x }) {
  return (
    <g transform={`translate(${x} 166)`}>
      <path d="M-22 9V-3C-22-12-13-15 0-15S22-12 22-3V9a5.5 6.5 0 0 1-11 0 5.5 6.5 0 0 1-11 0 5.5 6.5 0 0 1-11 0 5.5 6.5 0 0 1-11 0z" />
      <path strokeWidth="3.6" d="M-11-1V9M0-2V9M11-1V9" />
    </g>
  );
}

/** Held in the raised hand; it floats off once Chilka has landed. */
function Umbrella({ flip }) {
  return (
    <svg viewBox="0 0 282 298" className="peek-umbrella absolute inset-0 overflow-visible" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <g transform={flip ? "translate(264 0) scale(-1 1)" : undefined}>
        <path d="M188-62L214 124c2 12 18 10 17-2" />
        <path fill="var(--color-blue)" d="M72-28C76-92 124-132 178-138c56 0 106 32 120 82-14-12-30-12-42 2-12-12-32-10-42 6-14-12-34-8-42 8-12-12-32-8-42 8-14-12-40-10-58 4z" />
        <path d="M178-138l-4-14M178-138C152-116 134-76 130-32M178-138C200-118 212-84 214-48" />
      </g>
    </svg>
  );
}
