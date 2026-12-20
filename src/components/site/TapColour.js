"use client";

// TapColour — on touch screens a button (Action.js, `data-tap`) shows its
// hover colour when it is tapped, and only then. The colour stays for a
// moment after the finger lifts, so that a quick tap is seen too.
// A finger that starts on a button but scrolls leaves it as it is.

import { useEffect } from "react";

const WAIT = 80; // ms before a resting finger counts: it may be scrolling
const STAY = 500; // ms the colour stays after the finger lifts

export default function TapColour() {
  useEffect(() => {
    const stop = new AbortController();
    let press = null; // { el, id, timer }

    const on = (el) => el.setAttribute("data-hovered", "");
    const off = (el) => el.removeAttribute("data-hovered");

    const onDown = (e) => {
      const el = e.pointerType !== "mouse" && e.target.closest?.("[data-tap]");
      if (!el || press) return;
      press = { el, id: e.pointerId, timer: setTimeout(on, WAIT, el) };
    };
    const onEnd = (e) => {
      if (e.pointerId !== press?.id) return;
      const { el, timer } = press;
      press = null;
      clearTimeout(timer);
      if (e.type === "pointercancel") return off(el); // it became a scroll
      on(el);
      setTimeout(() => press?.el !== el && off(el), STAY);
    };

    const options = { capture: true, passive: true, signal: stop.signal };
    window.addEventListener("pointerdown", onDown, options);
    window.addEventListener("pointerup", onEnd, options);
    window.addEventListener("pointercancel", onEnd, options);
    return () => {
      stop.abort();
      clearTimeout(press?.timer);
    };
  }, []);
  return null;
}
