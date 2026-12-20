"use client";

// ScrollHover — hover effects for touch screens, where nothing can hover.
// It follows what the reader is looking at: whatever is near the middle of
// the screen gets `data-hovered`, and the styles treat that like a pointer
// resting on it ("lively" in globals.css). Mark an element with:
//   data-hover          a card or drawing: lively while it is in the middle,
//                       together with its neighbours in the same row
//   data-hover="turns"  the same, but a row takes turns, one at a time
//   data-hover="once"   a button: shows its colour once as it comes in, so
//                       that it keeps its own colour the rest of the time
// In a row that is swiped sideways only what is fully on screen takes part.
// With a mouse or trackpad this file does nothing.

import { useEffect } from "react";

const FOCUS = 0.47; // where the reader looks, as a share of the screen height
const CARDS = [0.16, 0.84]; // how far from there something still counts
const BUTTONS = [0.14, 0.8];
const ROW = 0.4; // share of its height a neighbour may lie higher or lower
const STICKY = 14; // px: a new row must be this much nearer to take over
const STAGGER = 90; // ms between neighbours
const TURN = 2600; // ms for one turn
const ONCE = 1500; // ms a button shows its colour
const START = 900; // ms after the page opens: let it come in first

export default function ScrollHover() {
  useEffect(() => {
    const touch = window.matchMedia("(hover: none)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set();
    let row = []; // the cards that are lively now
    let shown = new WeakSet(); // buttons that have had their moment
    let turn = 0; // whose turn it is
    let turning = 0;
    let frame = 0;
    let isReady = false;

    const later = (ms, run) => {
      const id = setTimeout(() => {
        timers.delete(id);
        run();
      }, ms);
      timers.add(id);
    };
    const on = (el) => el.setAttribute("data-hovered", "");
    const off = (el) => el.removeAttribute("data-hovered");

    function setRow(next) {
      if (next.length === row.length && next.every((el, i) => el === row[i])) return;
      const before = row;
      row = next;
      clearInterval(turning);
      before.filter((el) => !next.includes(el)).forEach(off);
      if (next[0]?.dataset.hover === "turns") {
        const show = () => next.forEach((el, i) => (i === turn % next.length ? on(el) : off(el)));
        show();
        if (next.length > 1 && !reduced.matches)
          turning = setInterval(() => {
            turn += 1;
            show();
          }, TURN);
        return;
      }
      // `row` may have changed by the time it is an element's turn
      next.filter((el) => !before.includes(el)).forEach((el, i) => later(i * STAGGER, () => row.includes(el) && on(el)));
    }

    function look() {
      frame = 0;
      if (!isReady) return;
      if (!touch.matches) return setRow([]);
      const { innerWidth: width, innerHeight: height } = window;
      const cards = [];
      const buttons = [];
      for (const el of document.querySelectorAll("[data-hover]")) {
        const r = el.getBoundingClientRect();
        if (!r.width) continue; // on the hidden page before this one
        const y = r.top + r.height / 2;
        const isButton = el.dataset.hover === "once";
        if (r.bottom < 0 || r.top > height) shown.delete(el);
        const [from, to] = isButton ? BUTTONS : CARDS;
        const onScreen = Math.min(r.right, width) - Math.max(r.left, 0);
        if (y < height * from || y > height * to || onScreen < r.width * 0.9) continue;
        const away = Math.abs(y - height * FOCUS) - (row.includes(el) ? STICKY : 0);
        (isButton ? buttons : cards).push({ el, y, away, tall: r.height });
      }

      const first = cards.length && cards.reduce((a, b) => (b.away < a.away ? b : a));
      setRow(cards.filter((c) => c.el.dataset.hover === first.el.dataset.hover && Math.abs(c.y - first.y) <= ROW * Math.min(c.tall, first.tall)).map((c) => c.el));

      if (reduced.matches) return;
      buttons
        .filter((b) => !shown.has(b.el))
        .forEach(({ el }, i) => {
          shown.add(el);
          later(i * STAGGER * 2, () => on(el));
          later(i * STAGGER * 2 + ONCE, () => off(el));
        });
    }

    const plan = () => {
      frame ||= requestAnimationFrame(look);
    };
    later(START, () => {
      isReady = true;
      plan();
    });
    // Cards come and go: the filter on /resources, for example.
    const changes = new MutationObserver(plan);
    changes.observe(document.body, { childList: true, subtree: true });
    // `capture` also hears rows that scroll sideways
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", plan);
    touch.addEventListener("change", plan);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(turning);
      cancelAnimationFrame(frame);
      changes.disconnect();
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", plan);
      touch.removeEventListener("change", plan);
      document.querySelectorAll("[data-hovered]").forEach(off);
    };
  }, []);
  return null;
}
