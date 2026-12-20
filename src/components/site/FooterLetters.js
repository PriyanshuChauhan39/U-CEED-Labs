"use client";

// The panel hidden behind the footer sheet. It is pinned to the bottom of
// the window, so scrolling lifts the sheet off it. Once enough of it shows,
// the letters of U/CEED and a few stickers drop in, pile up, and can be
// picked up and thrown, with the mouse or a finger (a tap knocks a letter up).
// Stickers with an `href` open that profile when clicked. Real physics: see
// lib/physics.js. They fall once: scrolling away or opening another page
// leaves the pile as it was, and only a page refresh starts it over.
// Chilka, the mascot, plays with the pile (FooterChilka.js).
// The pile is decorative (the same links are in the footer); the quote is real text for screen readers.

import { useEffect, useRef, useState } from "react";
import GridPaper from "@/components/sketch/GridPaper";
import Handwriting from "@/components/sketch/Handwriting";
import Sticker, { STICKERS, VINYL } from "@/components/stickers/Sticker";
import { SOCIALS } from "@/data/site";
import { createWorld } from "@/lib/physics";
import FooterChilka from "./FooterChilka";
import { LETTERS } from "./letterShapes";

// x: where a piece is dropped, in % of the width. wait: seconds.
// wide: left out on phones, to keep the pile small.
const DROPS = [
  { letter: "U", colour: VINYL.lilac, x: 10, angle: -0.5, spin: 1.4, wait: 0.25 },
  { letter: "/", colour: VINYL.orange, x: 27, angle: 0.3, spin: -1.2, wait: 0.7 },
  { letter: "C", colour: VINYL.yellow, x: 40, angle: 1.1, spin: -2.2, wait: 0.05 },
  { letter: "E", colour: VINYL.pink, x: 58, angle: -0.35, spin: 1.1, wait: 0.5 },
  { letter: "E", colour: VINYL.blue, x: 74, angle: 0.5, spin: -1.3, wait: 0.15 },
  { letter: "D", colour: VINYL.green, x: 91, angle: -0.4, spin: 1.2, wait: 0.4 },
  { sticker: "less", x: 24, angle: -0.5, spin: 0.8, wait: 1.15 },
  { sticker: "youtube", href: SOCIALS.youtube, x: 70, angle: 0.4, spin: -0.7, wait: 1.35 },
  { sticker: "sketch", x: 50, angle: -0.4, spin: 0.9, wait: 1.6 },
  { sticker: "instagram", href: SOCIALS.instagram, x: 86, angle: 0.5, spin: -0.8, wait: 1.85 },
  { sticker: "code", x: 33, angle: 0.3, spin: -0.5, wait: 2.1, wide: true },
  { sticker: "telegram", href: SOCIALS.telegram, x: 12, angle: 0.4, spin: -0.6, wait: 2.35, wide: true },
];
const STEP = 1 / 120;
const TAP = 8; // px a press may move and still be a tap

// How the pile was left: { width, places }. Kept until the page is refreshed.
let saved = null;
let fallen = false; // has everything dropped in?

const isPhone = (width) => width < 640;
// Height of a letter, in px. Stickers follow it, but stay readable.
const letterSize = (width, height) => (isPhone(width) ? width * 0.18 : Math.min(width * (width < 1216 ? 0.105 : 0.125), height * 0.3));
const stickerScale = (letter) => Math.max(0.7, (letter / 100) * 0.84);

export default function FooterLetters() {
  const edge = useRef(null);
  const panel = useRef(null);
  const pieces = useRef([]);
  const stage = useRef(null); // the running pile, for Chilka
  const [seen] = useState(() => fallen); // on an earlier page
  const [open, setOpen] = useState(seen); // stays true once opened
  const [onScreen, setOnScreen] = useState(false);

  // `edge` sits at the bottom of the sheet: it tells how far the sheet has lifted.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const lifted = entry.isIntersecting || entry.boundingClientRect.top < 0;
        setOnScreen(lifted);
        if (lifted) setOpen(true);
      },
      { rootMargin: "0px 0px -20% 0px" }
    );
    observer.observe(edge.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    return dropPieces(panel.current, pieces.current, stage);
  }, [open]);

  return (
    <>
      <div ref={edge} aria-hidden="true" />
      <div ref={panel} className="footer-panel sticky bottom-0 isolate h-[min(68svh,560px)] overflow-hidden text-white select-none tablet:h-[440px] phone:h-[380px]">
        <GridPaper fade="none" dark className="footer-grid" />
        <Drift />
        <figure className={`sketch pt-14 tablet:pt-11 phone:pt-9 ${open ? "is-drawn" : "is-paused"}`} style={{ "--d": seen ? "-20s" : "250ms", "--step": "36ms" }}>
          <blockquote className="sr-only">Design is really an act of communication.</blockquote>
          <figcaption className="sr-only">Don Norman</figcaption>
          <div aria-hidden="true" className="flex flex-wrap justify-center gap-x-3.5 px-4 text-white [--note:clamp(30px,3.9vw,44px)] phone:gap-x-2 phone:[--note:25px]">
            <Handwriting size="var(--note)">“Design is really</Handwriting>
            <Handwriting size="var(--note)" startAt={26}>an act of</Handwriting>
            <Handwriting size="var(--note)" startAt={39}>communication.”</Handwriting>
          </div>
          <div aria-hidden="true" className="mt-3 flex justify-center text-sun [--note:30px] tablet:[--note:25px] phone:mt-1.5 phone:[--note:21px]">
            <Handwriting size="var(--note)" startAt={66}>— Don Norman</Handwriting>
          </div>
        </figure>

        <div aria-hidden="true" className={onScreen ? undefined : "stk-paused"}>
          {DROPS.map((drop, i) => {
            const Tag = drop.href ? "a" : "div";
            return (
              <Tag
                key={i}
                ref={(el) => {
                  pieces.current[i] = el;
                }}
                {...(drop.href ? { href: drop.href, target: "_blank", rel: "noopener noreferrer", tabIndex: -1, draggable: false } : {})}
                className="footer-piece absolute top-0 left-0"
                style={{ visibility: "hidden" }}
              >
                {drop.sticker ? (
                  <Sticker name={drop.sticker} />
                ) : (
                  <svg viewBox="-60 -60 120 120" className="block overflow-visible">
                    <path d={LETTERS[drop.letter].d} fill={drop.colour} fillRule="evenodd" />
                  </svg>
                )}
              </Tag>
            );
          })}
        </div>
        <FooterChilka stage={stage} panel={panel} playing={open && onScreen} />
      </div>
    </>
  );
}

/** Small palette shapes drifting slowly through the dark. */
const FLOATERS = [
  { x: 8, y: 22, size: 12, shape: "round", colour: "bg-sun", time: 19, wait: -4 },
  { x: 22, y: 62, size: 9, shape: "up", colour: "bg-lilac", time: 23, wait: -11 },
  { x: 37, y: 80, size: 8, shape: "round", colour: "bg-lime", time: 17, wait: -2 },
  { x: 56, y: 58, size: 11, shape: "square", colour: "bg-white", time: 26, wait: -15 },
  { x: 71, y: 74, size: 9, shape: "round", colour: "bg-sun", time: 21, wait: -8 },
  { x: 84, y: 18, size: 12, shape: "down", colour: "bg-lime", time: 24, wait: -18 },
  { x: 94, y: 52, size: 8, shape: "round", colour: "bg-lilac", time: 18, wait: -6 },
];

function Drift() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      {FLOATERS.map((f, i) => (
        <span
          key={i}
          className={`footer-floater absolute opacity-70 ${f.colour}`}
          style={{ left: `${f.x}%`, top: `${f.y}%`, width: f.size, height: f.size, clipPath: `var(--shape-${f.shape})`, animationDuration: `${f.time}s`, animationDelay: `${f.wait}s` }}
        />
      ))}
    </div>
  );
}

/** Run the fall until everything rests. Returns the clean-up. */
function dropPieces(panel, els, stage) {
  const width = panel.clientWidth;
  const height = panel.clientHeight;
  const size = letterSize(width, height);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const world = createWorld(width, height);
  const items = [];
  let frame = 0;
  let last = 0;
  let clock = 0;
  let owed = 0;
  let quiet = 0;
  let hasEnded = false;

  const drop = (d, i, y, angle) => {
    const { hull, w, h } = d.sticker ? { ...STICKERS[d.sticker], hull: STICKERS[d.sticker].shape.hull } : { hull: LETTERS[d.letter].hull, w: 120, h: 120 };
    const scale = d.sticker ? stickerScale(size) : size / 100;
    const points = hull.map(([x, y]) => [x * scale, y * scale]);
    const half = (w * scale) / 2;
    const body = world.add({ points, x: Math.min(width - half, Math.max(half, (d.x / 100) * width)), y, angle, spin: calm ? 0 : d.spin });
    items.push({ body, i, el: els[i], half, up: (h * scale) / 2 });
    els[i].style.width = `${half * 2}px`;
    els[i].style.visibility = "visible";
  };
  const draw = () => {
    for (const { body, el, half, up } of items) {
      el.style.transform = `translate(${body.x - half}px, ${body.y - up}px) rotate(${body.angle}rad)`;
    }
  };

  // Been here before: put everything back where it lay.
  const again = saved?.width === width ? saved.places : null;
  again?.forEach(({ i, x, up, angle }) => {
    drop(DROPS[i], i, 0, angle);
    Object.assign(items.at(-1).body, { x, y: height - up, w: 0 });
  });
  const save = () => {
    if (waiting.length) return; // left before everything had fallen
    saved = { width, places: items.map(({ body, i }) => ({ i, x: body.x, up: height - body.y, angle: body.angle })) };
  };

  const waiting = again ? [] : DROPS.map((d, i) => ({ d, i })).filter(({ d }) => !(d.wide && isPhone(width))).sort((a, b) => a.d.wait - b.d.wait);

  // "Reduce motion": let them fall out of sight and show only the result.
  if (calm) {
    fallen = true;
    for (const { d, i } of waiting) {
      drop(d, i, -size, d.angle * 0.4);
      for (let n = 0; n < 160; n++) world.step(STEP);
    }
    if (!again) for (let n = 0; n < 600; n++) world.step(STEP);
    draw();
    return () => {
      save();
      items.forEach(({ el }) => (el.style.visibility = "hidden"));
    };
  }

  const tick = (now) => {
    owed += Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    while (owed >= STEP) {
      owed -= STEP;
      clock += STEP;
      while (waiting.length && waiting[0].d.wait <= clock) {
        const { d, i } = waiting.shift();
        drop(d, i, -size, d.angle);
        fallen ||= !waiting.length;
      }
      world.step(STEP);
    }
    draw();
    // Once nothing moves, stop working until someone touches a piece.
    quiet = !waiting.length && !world.isHolding() && world.energy() < 14 ? quiet + 1 : 0;
    frame = quiet > 30 ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    quiet = 0;
    if (!frame && !hasEnded) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  };
  if (again) draw();
  else wake();

  // What Chilka can do with the pile
  stage.current = {
    width,
    height,
    wake,
    isReady: () => !waiting.length,
    clearMovers: world.clearMovers,
    /** Chilka as a solid shape: shoulders are sloped, so pieces slide off. */
    mover: (m, x, floor) => world.mover({ points: [[-0.2, -0.9], [0.2, -0.9], [0.42, -0.62], [0.42, 0], [-0.42, 0], [-0.42, -0.62]].map(([a, b]) => [a * m, b * m]), x, y: floor }),
    /** How high the pile is around x. */
    topNear: (x, reach) => Math.min(height, ...items.filter(({ body }) => Math.abs(body.x - x) < reach + body.radius / 2).map(({ body }) => Math.min(...body.world.map((p) => p[1])))),
    /** Send the piece nearest to a point flying. */
    flick(x, y, direction, reach) {
      const far = ({ body }) => Math.hypot(body.x - x, body.y - y);
      const target = items.reduce((a, b) => (far(b) < far(a) ? b : a));
      if (far(target) > reach + target.body.radius) return false;
      Object.assign(target.body, { vx: direction * 560, vy: -760, w: direction * 4 });
      wake();
      return true;
    },
  };

  const at = (e) => {
    const box = panel.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const bodyOf = (target) => items.find(({ el }) => el.contains(target))?.body;

  // Mouse and finger alike: press to take hold, move to drag, let go to
  // throw. A press that hardly moved is a tap: it opens a sticker's link, and
  // with a finger it knocks a letter up.
  let press = null; // what is held: { id, body, isLink, x, y }
  let moved = 0; // px this press went, also read by the click that follows it
  const onDown = (e) => {
    const body = bodyOf(e.target);
    if (!body || !e.isPrimary || e.button > 0 || e.ctrlKey) return;
    if (e.pointerType === "mouse") e.preventDefault(); // no text selection
    press = { id: e.pointerId, body, isLink: Boolean(e.target.closest("a")), x: e.clientX, y: e.clientY };
    moved = 0;
    world.grab(body, ...at(e));
    wake();
  };
  const onMove = (e) => {
    if (e.pointerId !== press?.id) return;
    moved = Math.max(moved, Math.hypot(e.clientX - press.x, e.clientY - press.y));
    world.drag(...at(e));
  };
  const letGo = () => {
    press = null;
    world.release();
  };
  const onUp = (e) => {
    if (e.pointerId !== press?.id) return;
    const { body, isLink } = press;
    letGo();
    if (e.type !== "pointerup" || e.pointerType === "mouse" || isLink || moved > TAP) return;
    const [x] = at(e);
    // Whatever lies on top of it goes up as well, or it could not move.
    for (const { body: b } of items) {
      const near = 1 - Math.hypot(b.x - body.x, b.y - body.y) / (size * 2);
      if (b !== body && near > 0 && b.y < body.y) b.vy = Math.min(b.vy, -700 - 400 * near);
    }
    body.vy = -900;
    body.vx += (body.x - x) * 6;
    body.w += ((body.x - x) / size) * 5 || 1.5;
    wake();
  };
  // Throwing a sticker is not a click on its link.
  const onClick = (e) => {
    if (moved > TAP && bodyOf(e.target)) e.preventDefault();
  };
  // While a finger holds a piece the page stays where it is, and a long
  // press does not open the browser's menu. The start of a touch is left
  // alone on a link, or its tap would not open it.
  const onTouch = (e) => {
    if (press && e.cancelable && !(press.isLink && e.type === "touchstart")) e.preventDefault();
  };
  // A new width means a new floor: start over.
  let resizeTimer;
  let stop;
  const onResize = () => {
    if (panel.clientWidth === width) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      end();
      stop = dropPieces(panel, els, stage);
    }, 250);
  };

  panel.addEventListener("pointerdown", onDown);
  panel.addEventListener("click", onClick);
  panel.addEventListener("touchstart", onTouch, { passive: false });
  panel.addEventListener("touchmove", onTouch, { passive: false });
  panel.addEventListener("contextmenu", onTouch);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("resize", onResize);

  function end() {
    save();
    if (press) letGo();
    hasEnded = true;
    stage.current = null;
    cancelAnimationFrame(frame);
    clearTimeout(resizeTimer);
    panel.removeEventListener("pointerdown", onDown);
    panel.removeEventListener("click", onClick);
    panel.removeEventListener("touchstart", onTouch);
    panel.removeEventListener("touchmove", onTouch);
    panel.removeEventListener("contextmenu", onTouch);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("resize", onResize);
    items.forEach(({ el }) => (el.style.visibility = "hidden"));
  }
  return () => {
    end();
    stop?.();
  };
}
