"use client";

// Postman — the mascot brings a letter to the postbox. It runs along the
// footer's top line once, when the feedback section scrolls in.
// Place it in a `relative` box whose top edge is that line.
// For "reduce motion" the letter is already posted.

import { useEffect, useRef, useState } from "react";
import Runner from "@/components/mascot/Runner";
import { letter } from "@/components/mascot/props";

const RUN = 1900; // ms along the line
const POST = 900; // ms to post the letter

const LETTER_ARM = { hand: "grip", size: [17, 14], holds: letter };
const ACTS = {
  waiting: { pose: "undecided", look: [3, 0], arms: { r: { ...LETTER_ARM, angles: [-24, -50, -50] } } },
  running: {},
  posting: { pose: "undecided", move: "post", look: [3.6, 1], arms: { r: { ...LETTER_ARM, angles: [-16, -12, -8] } } },
  posted: { pose: "thumbsUp" },
};

export default function Postman() {
  const box = useRef(null);
  const [act, setAct] = useState("waiting");

  useEffect(() => {
    const timers = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setAct("posted");
        const after = (ms, next) => timers.push(setTimeout(() => setAct(next), ms));
        after(700, "running");
        after(700 + RUN, "posting");
        after(700 + RUN + POST, "posted");
      },
      { threshold: 1 }
    );
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="postman pointer-events-none absolute inset-x-0 bottom-full h-[calc(108px*var(--art))]" data-act={act}>
      <Postbox />
      {/* Stops an arm's length before the postbox */}
      <div className="absolute inset-y-0 left-[calc(52px*var(--art))] right-[calc(146px*var(--art))]">
        <Runner
          at={act === "waiting" ? 0 : 100}
          trip={RUN}
          carry={{ r: { ...LETTER_ARM, angles: [-10, -40, -40] } }}
          {...ACTS[act]}
          className="bottom-[calc(-11px*var(--art))] art-104 -translate-x-1/2"
        />
      </div>
    </div>
  );
}

function Postbox() {
  return (
    <svg viewBox="0 0 84 120" className="postbox absolute right-[calc(16px*var(--art))] bottom-0 art-76 overflow-visible" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path className="post-flag" fill="var(--color-sun)" d="M72 62V32h14v11H77v19z" />
      <path fill="var(--color-blue)" d="M12 106V36C12 18 25 6 42 6s30 12 30 30v70z" />
      <path fill="var(--color-ink)" d="M6 106h72v12H6z" />
      <path fill="#fff" d="M22 60h40v26H22z" />
      <path strokeWidth="2.400" d="M22 61l20 14 20-14" />
      <path strokeWidth="7" d="M25 42h34" />
    </svg>
  );
}
