"use client";

// The mouse pointer of the website: a hand in the mascot's style, drawn by the
// page itself, because a browser doesn't always show a picture as pointer.
// The normal pointer is hidden only while this one is on screen (data-hand).
//
//   rest    the pointing hand
//   hover   on anything clickable: it leans in and grows
//   press   a click: the finger pokes, with three little lines
//   hold    mouse button kept down, or dragging: the hand closes
//
// The exam keeps the normal pointer, like the real one: everything inside
// `data-own-cursor`. Fingers and pens never see the hand.
// Looks and movements: globals.css, "The hand".
import { useEffect, useRef } from "react";

const CLICKABLE =
  'a[href], button:enabled, select:enabled, summary, label:has(input:enabled), input:is([type="checkbox"], [type="radio"], [type="submit"]):enabled, .footer-piece, .chilka .mascot';
const HOLD_AFTER = 160; // ms the button stays down before the hand closes…
const HOLD_MOVE = 5; // …or px it moves

// Both hands share their knuckles and wrist.
const KNUCKLES =
  "C20.2 14.6 21.6 13.2 23.6 13.2 25.9 13.2 27 14.9 27.1 17.4 27.4 15.1 28.6 14 30.4 14 32.6 14 33.6 15.8 33.7 18.4 34.1 16.7 35.1 15.9 36.6 15.9 38.8 15.9 39.8 17.6 39.8 20.2 39.8 24.6 39.3 28 36.9 31.6 35 34.4 34.2 36.4 34.4 39.4";
const WRIST =
  "C34.5 40.8 33.8 41.5 32.6 41.5 30.6 41.5 30 38 27.9 38 25.8 38 25.2 41.5 23.2 41.5L18.6 41.5C17 41.5 16.2 40.8 16.2 39.4";
const POINT = `M13.4 22.6C12.6 18.2 11.6 13.6 10.8 9.2 10.1 5.2 12 3 14.3 3 16.8 3 17.9 5 18.4 7.4 19 10.6 19.6 13.9 20.1 17.2${KNUCKLES}${WRIST}C16.2 37.6 15 36.3 13.2 34.6 10.6 32.2 9.2 29.6 7.4 26.9 6 24.9 4 23.6 4 21.2 4 18.9 5.9 17.6 8 17.8 10.2 18 11.8 20 13.4 22.6Z`;
const FIST = `M14 24.6C13 22.4 11.9 20 11.9 17.8 11.9 15.3 13.5 13.8 15.8 13.8 18.1 13.8 19.4 15.2 20.1 17.4${KNUCKLES}${WRIST}C16.2 37.6 15.4 36.6 13.4 34.8 10.4 32.2 8.6 29.4 8.6 26 8.6 23.4 9.8 22 11.6 22 12.8 22 13.6 22.8 14 24.6L15.4 27.6`;
const PALM = "M20.5 27V33M25.5 27V33M30.5 27V33";
const TICKS = "M4.6 1.2L1.2-2.2M14.3-4.4V-9.4M24-.2L27.4-3.6";

export default function HandCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const hand = ref.current;
    const root = document.documentElement;
    let shown = false;
    let above = null; // the pop-up the hand was last lifted over
    let clickable = false;
    let press = null; // { x, y, timer, held }

    const pose = () => {
      hand.dataset.pose = press ? (press.held ? "hold" : "press") : clickable ? "hover" : "rest";
    };
    const hold = () => {
      if (!press) return;
      clearTimeout(press.timer);
      press.held = true;
      pose();
    };
    const release = () => {
      clearTimeout(press?.timer);
      press = null;
      pose();
    };

    // Pop-ups and full screen open above everything else, so the hand goes
    // up again after them.
    const lift = () => {
      if (!hand.showPopover) return;
      if (hand.matches(":popover-open")) hand.hidePopover();
      hand.showPopover();
    };
    const show = () => {
      const popup = [...document.querySelectorAll("dialog[open]")].at(-1) ?? null;
      if (!shown || popup !== above) lift();
      above = popup;
      shown = true;
      root.dataset.hand = "";
    };
    const hide = () => {
      if (!shown) return;
      release();
      shown = false;
      delete root.dataset.hand;
      if (hand.hidePopover && hand.matches(":popover-open")) hand.hidePopover();
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      if (e.target.closest?.("[data-own-cursor]")) return hide();
      hand.style.translate = `${e.clientX}px ${e.clientY}px`;
      if (press && !(e.buttons & 1)) release(); // let go outside the window
      if (press && !press.held && Math.hypot(e.clientX - press.x, e.clientY - press.y) > HOLD_MOVE) hold();
      clickable = Boolean(e.target.closest?.(CLICKABLE));
      show();
      pose();
    };
    const onDown = (e) => {
      if (e.pointerType !== "mouse") return hide();
      onMove(e);
      if (e.button !== 0 || !shown) return;
      press = { x: e.clientX, y: e.clientY, held: false, timer: setTimeout(hold, HOLD_AFTER) };
      if (e.target.closest?.(".footer-piece")) hold();
      pose();
    };
    // Browsers drag links and pictures with a pointer of their own: not here.
    const onDragStart = (e) => {
      if (shown && e.target.closest?.("a, img")) e.preventDefault();
    };
    const onFullScreen = () => {
      if (shown) lift();
    };

    const stop = new AbortController();
    const on = (target, type, listener) => target.addEventListener(type, listener, { capture: true, signal: stop.signal });
    on(window, "pointermove", onMove);
    on(window, "pointerover", onMove); // the page moved under a still mouse
    on(window, "pointerdown", onDown);
    on(window, "pointerup", release);
    on(window, "pointercancel", release);
    on(document, "dragstart", onDragStart);
    on(document, "fullscreenchange", onFullScreen);
    root.addEventListener("pointerleave", hide, { signal: stop.signal });
    return () => {
      stop.abort();
      hide();
    };
  }, []);

  return (
    <div ref={ref} popover="manual" aria-hidden="true" data-pose="rest" className="hand">
      <svg viewBox="0 0 48 48" fill="#fff" strokeLinecap="round" strokeLinejoin="round">
        <g className="hand-ticks">
          <path d={TICKS} stroke="#fff" strokeWidth="5.6" />
          <path d={TICKS} stroke="#0a0a0a" strokeWidth="2.8" />
        </g>
        {[
          ["hand-point", POINT],
          ["hand-fist", FIST],
        ].map(([name, shape]) => (
          <g key={name} className={name}>
            <path d={shape} stroke="#fff" strokeWidth="5.6" />
            <path d={shape} stroke="#0a0a0a" strokeWidth="3" />
            <path d={PALM} stroke="#0a0a0a" strokeWidth="2.6" />
          </g>
        ))}
      </svg>
    </div>
  );
}
