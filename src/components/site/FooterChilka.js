"use client";

// Chilka, the mascot, playing behind the footer sheet. One visit follows
// another for as long as the panel is on screen (VISITS):
//   hang   comes down from the top on a string, upside down
//   push   walks in from a side and shoves the letters along
//   peek   leans in from a side, then flicks a piece away
// The eyes follow the pointer, and a click or tap makes Chilka giggle.
// `stage` is the pile of letters (FooterLetters.js): { width, height, isReady,
// wake, mover, topNear, flick }. Movements: "Chilka" in globals.css.
// For "reduce motion" Chilka just hangs there and says hi.

import { useEffect, useRef, useState } from "react";
import Mascot from "@/components/mascot/Mascot";
import Handwriting from "@/components/sketch/Handwriting";

const VISITS = [
  { act: "hang", line: "Hi, my name is Chilka!" },
  { act: "push", side: "left", line: "Coming through!", then: "Hi!" },
  { act: "peek", side: "right", line: "Hi! Come and play!", then: "Catch!" },
  { act: "push", side: "right", line: "Here I come!", then: "Hi there!" },
  { act: "peek", side: "left", line: "Hi again!", then: "Catch!" },
];
const FIRST = 2800; // ms after the panel opens
const PAUSE = 1500; // ms between two visits
const SLIDE = 900; // ms to come or go, same as .chilka-slide
const GIGGLE = 1500;
const BELOW_QUOTE = 200; // px from the top of the panel

const OPEN = { hand: "open" };
const STAND = { l: { angles: [105.5, 105.5, 0], foot: "left" }, r: { angles: [74.5, 74.5, 0], foot: "right" } };
const SIDE = { l: { angles: [90, 90, 0], foot: "right" }, r: { angles: [90, 90, 0], foot: "right" } };
const WAVE = { ...OPEN, angles: [-24, -62, -68], size: [17, 15] };
const POSES = {
  // Upside down, so the free arm dangles towards the head
  hang: {
    arms: { l: { ...OPEN, angles: [212, 246, 252], flip: true }, r: WAVE },
    legs: { l: { angles: [93, 93, 0], foot: "left" }, r: { angles: [87, 87, 0], foot: "right" } },
    move: "wave",
  },
  shove: {
    arms: { l: { ...OPEN, angles: [24, 4, -14], size: [20, 14] }, r: { ...OPEN, angles: [0, -6, -14], size: [18, 14] } },
    legs: SIDE,
    move: "shove",
  },
  flick: { arms: { l: { ...OPEN, angles: [128, 100, 100], flip: true }, r: { angles: [8, 14, 14], hand: "point", size: [20, 16] } }, legs: STAND, move: "point" },
};

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const sizeFor = (width) => Math.round(Math.min(146, Math.max(68, width * 0.125)));
const STOP = Symbol("stop");

export default function FooterChilka({ stage, panel, playing }) {
  const [visit, setVisit] = useState(null); // what is on screen now
  const [isGiggling, setGiggling] = useState(false);
  const box = useRef(null);
  const giggling = useRef(0);
  const turn = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let alive = true;
    const timers = new Set();
    const letGo = () => stage.current?.clearMovers();
    const wait = (ms) =>
      new Promise((resolve, reject) => {
        const id = setTimeout(() => {
          timers.delete(id);
          if (alive) resolve();
          else reject(STOP);
        }, ms);
        timers.add(id);
      });
    const frame = () => new Promise((resolve, reject) => requestAnimationFrame((now) => (alive ? resolve(now) : reject(STOP))));
    const change = (more) => setVisit((v) => v && { ...v, ...more });
    // Stay this long, and longer while being tickled.
    const stay = async (ms) => {
      await wait(ms);
      while (giggling.current) await wait(150);
    };

    async function hang(size) {
      setVisit({ act: "hang", pose: "hang", size });
      await wait(60);
      change({ isIn: true });
      await wait(SLIDE - 200);
      change({ line: VISITS[0].line });
      await stay(5200);
      change({ line: null });
      await wait(250);
      change({ isIn: false });
      await wait(SLIDE);
    }

    async function push({ side, line, then }, size) {
      const { width, height, mover, wake } = stage.current;
      const isRight = side === "right";
      const outside = -size * 0.7;
      const inside = size * (width < 640 ? 0.62 : 1.05);
      const at = (d) => (isRight ? width - d : d);
      const place = (d) => {
        box.current?.style.setProperty("--x", `${at(d) - size / 2}px`);
        box.current?.style.setProperty("--in", `${d - size / 2}px`); // keeps the bubble on screen
      };
      const walk = async (from, to, ms, each) => {
        let start;
        for (let t = 0; t < 1; ) {
          const now = await frame();
          start ??= now;
          t = Math.min(1, (now - start) / ms);
          const d = from + (to - from) * ease(t);
          place(d);
          each?.(at(d));
        }
      };

      setVisit({ act: "push", side, pose: "shove", size, isIn: true, line });
      const solid = mover(size, at(outside), height);
      try {
        await walk(outside, inside, 2200, (x) => {
          solid.tx = x;
          wake();
        });
        change({ pose: "wave", line: null });
        await wait(250);
        change({ line: then });
        await stay(2600);
      } finally {
        solid.remove(); // what leant on Chilka tumbles down
        wake();
      }
      change({ pose: "run", leaves: true, line: null });
      await walk(inside, outside, 850);
    }

    async function peek({ side, line, then }, size) {
      const { width, height, topNear, flick } = stage.current;
      const isRight = side === "right";
      const x = isRight ? width - size : size;
      // Just above the pile, where the pointing finger reaches it, but with
      // the bubble below the quote
      const top = Math.min(height * 0.62, Math.max(BELOW_QUOTE, topNear(x, size * 0.6) - size * 0.95));
      setVisit({ act: "peek", side, pose: "wave", size, top });
      await wait(60);
      change({ isIn: true });
      await wait(SLIDE - 250);
      change({ line });
      await stay(2900);
      change({ pose: "flick", line: null });
      await wait(420);
      if (flick(x, top + size, isRight ? -1 : 1, size * 1.5)) change({ line: then });
      await stay(1500);
      change({ line: null, isIn: false });
      await wait(SLIDE);
    }

    async function play() {
      await wait(FIRST);
      for (;;) {
        const next = VISITS[turn.current % VISITS.length];
        const current = stage.current;
        const size = sizeFor(panel.current.clientWidth);
        const covered = panel.current.previousElementSibling.getBoundingClientRect().top - panel.current.getBoundingClientRect().top;
        if (next.act === "hang" && covered > 24) {
          await wait(300); // the sheet still hides the top of the panel
          continue;
        }
        if (!current?.isReady()) {
          await wait(300);
          continue;
        }
        turn.current += 1;
        if (next.act === "hang") await hang(size);
        else if (next.act === "push") await push(next, size);
        else await peek(next, size);
        setVisit(null);
        await wait(PAUSE);
      }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setVisit({ act: "hang", pose: "hang", size: sizeFor(panel.current.clientWidth), isIn: true, line: VISITS[0].line }), 0);
      return () => clearTimeout(id);
    }
    play().catch((reason) => {
      if (reason !== STOP) throw reason;
    });
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      letGo(); // in case a push was going on
      setVisit(null);
    };
  }, [playing, stage, panel]);

  // The eyes follow the pointer.
  useEffect(() => {
    if (!visit) return;
    const look = (e) => {
      const eyes = box.current?.querySelector("[data-part='eyes']");
      if (!eyes) return;
      const face = eyes.getBoundingClientRect();
      const dx = e.clientX - (face.left + face.width / 2);
      const dy = e.clientY - (face.top + face.height / 2);
      const far = Math.hypot(dx, dy) || 1;
      // Into the turned (or mirrored) drawing
      const m = eyes.parentNode.getScreenCTM();
      const scale = Math.hypot(m.a, m.b);
      const r = Math.min(4.5, far / 30) / far / scale;
      eyes.style.transform = `translate(${(dx * m.a + dy * m.b) * r}px, ${(dx * m.c + dy * m.d) * r}px)`;
    };
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, [visit]);

  useEffect(() => () => clearTimeout(giggling.current), []);

  function tickle() {
    clearTimeout(giggling.current);
    setGiggling(true);
    giggling.current = setTimeout(() => {
      giggling.current = 0;
      setGiggling(false);
    }, GIGGLE);
  }

  if (!visit) return null;
  const { act, side, pose, size, top, isIn, leaves, line } = visit;
  const says = isGiggling ? "Hehe!" : line;
  // The drawing faces right; mirrored it faces left.
  const isMirrored = (side === "right") !== Boolean(leaves);

  return (
    <div ref={box} aria-hidden="true" className={`chilka ${isIn ? "is-in" : ""} ${isGiggling ? "is-giggling" : ""}`} data-act={act} data-side={side} style={{ "--size": `${size}px`, top: act === "peek" ? top : undefined }}>
      <div className="chilka-slide">
        <div className="chilka-swing" onClick={tickle}>
          {act === "hang" && <span className="chilka-string" />}
          <Mascot shadow={false} halo={5} pose={POSES[pose] ?? pose} flip={isMirrored} tilt={pose === "shove" ? 9 : pose === "run" ? 6 : 0} className={act === "hang" ? "rotate-180" : ""} />
        </div>
      </div>
      {says && (
        <div key={says} className="says chilka-says sketch is-drawn">
          <Handwriting size="var(--say)">{says}</Handwriting>
        </div>
      )}
    </div>
  );
}
