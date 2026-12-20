"use client";

// Smooth scrolling with the mouse wheel or trackpad.
// 1. Sections marked `data-screen` (they fill the window) are shown one at a
//    time: one scroll movement takes the page to the next or previous one.
//    Where the last of them ends, normal scrolling begins.
// 2. Everywhere else the page stays under the reader's control. A trackpad is
//    smooth by itself: the page follows the fingers and stops with them. A
//    mouse wheel moves in steps, which Safari, for one, shows as jumps: the
//    page glides from one to the next, the same in every browser, and turns
//    round at once when the wheel does.
// 3. Links within a page: Safari rushes there in 0.2 s, so it travels here too.
// Keyboard and scrollbar stay as the browser does them. Touch screens use
// the browser's own snapping ([data-screen] in globals.css). Nothing changes
// for people who ask for reduced motion.

import { useEffect } from "react";

const EASE = 0.18; // gliding: share of the remaining way in one 60 Hz frame
const LINE = 40; // px, for mice that count in lines
const JUMP_MS = 850; // from one full screen to the next
const PAUSE = 160; // ms without wheel events: the next one is a new movement
const PUSH = 8; // px a movement needs before the page leaves a screen
const SPARE = 48; // px a section may be taller than the window and still fit

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const limit = (value, min, max) => Math.max(min, Math.min(max, value));

// Is this a trackpad (or a mouse that scrolls like one) or a wheel that clicks?
// A clicking wheel counts in lines. Counted in pixels, its steps are multiples
// of 120 on Windows and Linux. A Mac speeds the wheel up, which leaves
// fractions (13.9996) or whole lines, while a trackpad starts with a few whole
// pixels. So ask at the start of a movement.
function isTrackpad(e, mode) {
  if (mode !== 0) return false;
  if (!navigator.platform.startsWith("Mac")) return e.wheelDeltaY % 120 !== 0;
  return Number.isInteger(e.deltaY) && e.deltaY % LINE !== 0;
}

// Something under the pointer that can scroll by itself goes first.
function scrollsItself(element, down) {
  for (let el = element; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (down ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
  }
  return false;
}

// Where the page stops: the top of every full screen and the end of the last.
// None if they don't fit the window, as on phones. After a click on a link,
// Next.js keeps the page before in the document, hidden: its sections have no
// height and must not count, or every other page would jump like the homepage.
function findStops() {
  const screens = [...document.querySelectorAll("[data-screen]")].map((el) => el.getBoundingClientRect()).filter((r) => r.height > 0);
  if (!screens.length || screens.some((r) => r.height > window.innerHeight + SPARE)) return [];
  const stops = screens.map((r) => Math.round(r.top + window.scrollY));
  stops[0] = 0; // the first one begins under the header
  return [...stops, Math.round(screens.at(-1).bottom + window.scrollY)];
}

export default function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let at = 0; // where this file last put the page
    let target = 0;
    let isJumping = false;
    // The wheel movement going on. One movement changes the screen only once,
    // however long the trackpad keeps rolling after it.
    let lastTime = 0;
    let lastDelta = 0;
    let pushed = 0;
    let isSpent = false;
    let jumpEnd = 0;
    // What the reader scrolls with, decided at the start of every movement
    let onTrackpad = true;
    let lastWheel = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      isJumping = false;
    };
    const put = (y) => {
      at = y;
      window.scrollTo({ top: y, behavior: "instant" });
    };
    // Moved by something else: a key, a link, the scrollbar
    const isTakenOver = () => Math.abs(window.scrollY - at) > 2;

    function jump(to) {
      stop();
      const from = (at = window.scrollY);
      const begin = performance.now();
      isJumping = true;
      isSpent = true;
      const step = (now) => {
        if (isTakenOver()) return stop();
        const part = limit((now - begin) / JUMP_MS, 0, 1);
        put(from + (to - from) * ease(part));
        if (part < 1) frame = requestAnimationFrame(step);
        else {
          stop();
          jumpEnd = now;
        }
      };
      frame = requestAnimationFrame(step);
    }

    function glide(distance, min) {
      const max = root.scrollHeight - window.innerHeight;
      if (frame) {
        const isTurning = distance * (target - at) < 0;
        target = limit((isTurning ? at : target) + distance, min, max);
        return;
      }
      at = window.scrollY;
      target = limit(at + distance, min, max);
      let last = performance.now();
      const step = (now) => {
        if (isTakenOver()) return stop();
        const passed = limit(now - last, 0, 50);
        last = now;
        const next = at + (target - at) * (1 - (1 - EASE) ** (passed / (1000 / 60)));
        const isThere = Math.abs(target - next) < 0.5;
        put(isThere ? target : next);
        frame = isThere ? 0 : requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    function onWheel(e) {
      const mode = e.deltaMode; // read first, or Firefox turns lines into pixels
      const now = performance.now();
      if (now - lastWheel > PAUSE) onTrackpad = isTrackpad(e, mode);
      lastWheel = now;
      if (reduced.matches || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY || root.style.overflow === "hidden") return;
      if (scrollsItself(e.target, e.deltaY > 0)) return;
      const stops = findStops();
      // The browser is scrolling already, or does it best
      if (!e.cancelable || (!stops.length && onTrackpad)) return stop();
      e.preventDefault();
      if (isJumping && !stops.length) stop(); // on the way to a link: the reader decides

      const delta = e.deltaY * [1, LINE, window.innerHeight][mode];
      const size = Math.abs(delta);
      // A new movement: after a pause, the other way, with more force than
      // before, or a mouse wheel that is simply turned on and on
      const isNew =
        now - lastTime > PAUSE ||
        delta * lastDelta < 0 ||
        (size > 10 && size > Math.abs(lastDelta) * 1.5) ||
        (isSpent && size >= 80 && size >= Math.abs(lastDelta) && now - jumpEnd > PAUSE);
      lastTime = now;
      lastDelta = delta;
      if (isJumping) return;
      if (isNew) {
        pushed = 0;
        isSpent = false;
      }
      if (isSpent) return;

      const y = Math.max(0, window.scrollY); // Safari: less than 0 while it bounces at the top
      const end = stops.at(-1) ?? 0;
      const isOnScreens = delta > 0 ? y < end - 2 : y <= end + 2;
      if (!isOnScreens && onTrackpad) {
        stop();
        // Back at the full screens: rest there until the next movement
        if (delta < 0 && y + delta <= end) isSpent = true;
        return put(limit(y + delta, end, root.scrollHeight - window.innerHeight));
      }
      if (!isOnScreens) return glide(delta, end);

      pushed += delta;
      if (Math.abs(pushed) < PUSH) return;
      const to = delta > 0 ? stops.find((s) => s > y + 2) : stops.findLast((s) => s < y - 2);
      if (to !== undefined) jump(to);
    }

    function onClick(e) {
      const link = e.target.closest?.('main a[href^="#"]');
      const goal = link && document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!goal || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || reduced.matches) return;
      e.preventDefault();
      const from = window.scrollY;
      const space = parseFloat(getComputedStyle(root).scrollPaddingTop) + parseFloat(getComputedStyle(goal).scrollMarginTop);
      const to = goal.getBoundingClientRect().top + from - space;
      // The browser follows the link first: address, back button and keyboard
      // focus are right. Then, before that is seen, the trip starts over here.
      window.location.hash = link.hash;
      put(from);
      jump(limit(to, 0, root.scrollHeight - window.innerHeight));
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    if (navigator.vendor.startsWith("Apple")) window.addEventListener("click", onClick);
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
