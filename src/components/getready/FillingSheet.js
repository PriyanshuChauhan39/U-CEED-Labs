"use client";

// FillingSheet — the background of the loading screen: graph paper that
// fills up with tiles, like the board of a puzzle game. Each tile drops a
// short way into its square and lands with a small bounce. The pile starts
// at the bottom and is as high as the percentage: half the screen at 50%,
// full at 100%. Some tiles carry a question marker of the exam. A new tip
// recolours the pile from the bottom up.
//
// At the end (ground "ink") the board is dull while "all the best!" is
// written. With its exclamation mark one ripple runs outwards from the
// words: some tiles flash up in colour, the markers light up and hop. Then
// everything is dull again, and only after that the screen leaves
// (FINISH_SECONDS in data/getReady.js).
//
// Tiles are paler around everything marked data-quiet in the same box. The
// ripple starts at data-quiet="words".
//   progress   0 to 1
//   ground     the colour of the screen: a key of LOOKS
// With "reduce motion" tiles fade in where they are, and at the end the
// markers only light up and go dull.

import { useEffect, useEffectEvent, useRef } from "react";

const CELL = 32;
const MARKED = 0.09; // how many tiles carry a marker
const DROP = 2.4 * CELL; // how far a tile falls
const FALL = 0.42; // seconds; up to twice as quick towards the end
const BOUNCE = 0.26;
const WAVE = 0.8; // seconds a new colour needs from bottom to top
const CHEER = 1.3; // seconds on black until the ripple starts: the "!" is being written
const RIPPLE = 0.75; // seconds it needs to the edge of the screen
const COLOURED = 0.13; // how many tiles it colours
const ROOM = [44, 96]; // px around texts in which tiles get paler: on phones, on larger screens
const PALEST = 0.35; // a tile right behind a text

// Tiles are soft tones of the ground; markers have a colour of their own.
// Each is [colour, opacity].
const LOOKS = {
  sun: { line: "10 10 10 / 0.085", tiles: [["#ffffff", 0.46], ["#ffffff", 0.32], ["#ffffff", 0.2], ["#ff6b12", 0.2]], markers: [["#ffffff", 1], ["#ff6b12", 0.85]] },
  lilac: { line: "10 10 10 / 0.085", tiles: [["#ffffff", 0.75], ["#ffffff", 0.52], ["#ffffff", 0.32], ["#2f55ff", 0.13]], markers: [["#2f55ff", 0.7], ["#ff9ae0", 1], ["#ffc531", 1]] },
  lime: { line: "10 10 10 / 0.085", tiles: [["#ffffff", 0.62], ["#ffffff", 0.44], ["#ffffff", 0.26], ["#0aa65c", 0.16]], markers: [["#0aa65c", 0.75], ["#ffffff", 1], ["#ffc531", 1]] },
  paper: { line: "10 10 10 / 0.085", tiles: [["#d8dcfd", 0.95], ["#d8dcfd", 0.68], ["#d8dcfd", 0.4], ["#ffd3f1", 0.5]], markers: [["#ffc531", 1], ["#c9ec55", 1], ["#ff9ae0", 0.95], ["#2f55ff", 0.6]] },
  ink: { line: "255 255 255 / 0.1", tiles: [["#d8dcfd", 0.12], ["#d8dcfd", 0.085], ["#d8dcfd", 0.055], ["#ffffff", 0.03]], markers: [["#ffc531", 1], ["#d3f06c", 1], ["#ff9ae0", 1], ["#d8dcfd", 1]] },
};
const DULL = 0.22; // markers on black, before and after the ripple

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const clamp = (n) => Math.max(0, Math.min(1, n));
const arc = (t) => Math.sin(Math.PI * clamp(t)); // 0, up to 1, back to 0

// `t` seconds after the ripple reached a tile:
// the size of its colour: in fast, then shrinking away
const flash = (t) => (t <= 0 || t > 0.95 ? 0 : t < 0.16 ? 1 - (1 - t / 0.16) ** 3 : 1 - ((t - 0.16) / 0.79) ** 2);
// how brightly it glows: on fast, held for a moment, dull again after 1.1s
const glow = (t) => Math.min(clamp(t / 0.15), clamp((1.1 - t) / 0.6));
// how high its marker is: one hop and a small one after it
const hop = (t) => arc(t / 0.44) + 0.28 * arc((t - 0.44) / 0.28);

export default function FillingSheet({ progress, ground }) {
  const ref = useRef(null);
  const latest = useEffectEvent(() => ({ progress, ground }));

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = performance.now();
    let tiles = [];
    let measured = 0; // seconds since the texts were last measured
    let shown = latest().ground; // the colours on screen
    let wave = 9; // seconds since they last changed

    const isEnd = () => shown === "ink";
    const colour = (tile) => ({ tile: LOOKS[shown].tiles[tile.tone], marker: pick(LOOKS[shown].markers) });

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      const filled = latest().progress;
      const rows = Math.ceil(height / CELL);
      tiles = [];
      for (let x = ((width / 2) % CELL) - CELL; x < width; x += CELL) {
        const late = Math.random() * 2.4; // columns are not equally high
        for (let row = 0; row < rows; row++) {
          const turn = (rows - 1 - row + late + Math.random() * 0.8) / (rows + 2.4);
          const tile = {
            x: x + CELL / 2,
            y: row * CELL + CELL / 2,
            turn, // the percentage it falls at, 0 to 1
            age: turn < filled ? 9 : -1, // seconds since then
            tone: Math.floor(Math.random() * 4),
            shape: Math.random() < MARKED && pick(["up", "down", "round"]),
            party: Math.random() < COLOURED && pick(LOOKS.ink.markers)[0], // its colour in the ripple
            lean: Math.random() < 0.5 ? -1 : 1, // which way its marker tilts in a hop
            far: 1, // from the words, 1 at the edge of the screen
            room: 1,
          };
          tile.look = tile.old = colour(tile);
          tiles.push(tile);
        }
      }
      measure();
      for (const t of tiles) t.room = t.space;
      if (isEnd()) aim();
      draw();
    }

    // How much space each tile has: 0 at a text, 1 in the open
    function measure() {
      measured = 0;
      const box = canvas.getBoundingClientRect();
      const room = ROOM[width < 640 ? 0 : 1];
      const quiet = [...canvas.parentElement.querySelectorAll("[data-quiet]")].map((el) => {
        const r = el.getBoundingClientRect();
        return [r.left - box.left, r.top - box.top, r.right - box.left, r.bottom - box.top];
      });
      for (const t of tiles) {
        t.space = 1;
        for (const [left, top, right, bottom] of quiet) {
          const away = Math.hypot(Math.max(left - t.x, 0, t.x - right), Math.max(top - t.y, 0, t.y - bottom));
          t.space = Math.min(t.space, Math.max(0, away - CELL / 2) / room);
        }
      }
    }

    // How far each tile is from "all the best!"
    function aim() {
      const words = canvas.parentElement.querySelector('[data-quiet="words"]');
      if (!words) return;
      const box = canvas.getBoundingClientRect();
      const r = words.getBoundingClientRect();
      const cx = (r.left + r.right) / 2 - box.left;
      const cy = (r.top + r.bottom) / 2 - box.top;
      const corner = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));
      for (const t of tiles) t.far = Math.hypot(t.x - cx, t.y - cy) / corner;
    }

    function draw() {
      g.clearRect(0, 0, width, height);
      for (const t of tiles) if (t.age >= 0) drawTile(t);
      g.globalAlpha = 1;
      g.strokeStyle = `rgb(${LOOKS[shown].line})`;
      g.lineWidth = 1;
      g.beginPath();
      for (let x = (width / 2) % CELL; x < width; x += CELL) {
        g.moveTo(Math.round(x) + 0.5, 0);
        g.lineTo(Math.round(x) + 0.5, height);
      }
      for (let y = 0; y < height; y += CELL) {
        g.moveTo(0, y + 0.5);
        g.lineTo(width, y + 0.5);
      }
      g.stroke();
      // Markers last: in a hop they leave their own tile
      for (const t of tiles) if (t.age >= 0 && t.shape) drawMarker(t);
    }

    // Falling and bouncing: how far above its square, and how squashed
    function landing(t) {
      if (still.matches) return [0, 0];
      const left = 1 - clamp(t.age / FALL) ** 2;
      return [left * DROP, arc((t.age - FALL) / BOUNCE) * 0.14];
    }

    // The old and the new colour, with how much there is of each
    function mix(t, part) {
      const isNew = isEnd() ? clamp((wave - 0.35) / 0.4) : clamp((wave - (1 - t.y / height) * WAVE) / 0.35);
      const isOld = isEnd() ? clamp(1 - wave / 0.25) : 1 - isNew;
      const parts = [];
      if (isOld > 0) parts.push([t.old[part][0], t.old[part][1] * isOld]);
      if (isNew > 0) parts.push([t.look[part][0], t.look[part][1] * isNew]);
      return parts;
    }

    const since = (t) => (isEnd() ? wave - CHEER - (still.matches ? 0 : t.far * RIPPLE) : -1);

    function drawTile(t) {
      const [above, squash] = landing(t);
      const strength = clamp(t.age / 0.18) * (PALEST + (1 - PALEST) * t.room);
      const s = since(t);
      const w = (CELL - 3) * (1 + squash * 0.5);
      const h = (CELL - 3) * (1 - squash);
      const floor = t.y + CELL / 2 - 1 - above;
      for (const [fill, opacity] of mix(t, "tile")) {
        g.globalAlpha = strength * opacity * (1 + glow(s));
        g.fillStyle = fill;
        box(t.x + 0.5, floor - h / 2, w, h);
      }
      const size = t.party && !still.matches ? flash(s) * clamp(t.room * 1.4) : 0;
      if (size > 0.05) {
        g.globalAlpha = 1;
        g.fillStyle = t.party;
        box(t.x + 0.5, t.y + 0.5, (CELL - 3) * size, (CELL - 3) * size);
      }
    }

    function box(x, y, w, h) {
      g.beginPath();
      if (g.roundRect) g.roundRect(x - w / 2, y - h / 2, w, h, Math.min(6, w / 3));
      else g.rect(x - w / 2, y - h / 2, w, h);
      g.fill();
    }

    function drawMarker(t) {
      const [above, squash] = landing(t);
      const s = since(t);
      const up = still.matches ? 0 : hop(s);
      const lit = isEnd() ? DULL + (1 - DULL) * glow(s) : 1;
      const r = 8.5 * (1 + 0.25 * up);
      g.save();
      g.translate(t.x + 0.5, t.y + 0.5 - above + squash * CELL * 0.5 - up * 14);
      g.rotate(up * 0.3 * t.lean);
      g.scale(1 + squash * 0.5, 1 - squash);
      for (const [fill, opacity] of mix(t, "marker")) {
        g.globalAlpha = clamp(t.age / 0.18) * opacity * lit * clamp(t.room * 1.5);
        g.fillStyle = fill;
        trace(t.shape, r);
      }
      g.restore();
    }

    function trace(shape, r) {
      g.beginPath();
      if (shape === "round") g.arc(0, 0, r, 0, Math.PI * 2);
      else {
        const s = shape === "up" ? 1 : -1;
        g.moveTo(0, -r * 1.15 * s);
        g.lineTo(r, -r * 0.35 * s);
        g.lineTo(r, r * s);
        g.lineTo(-r, r * s);
        g.lineTo(-r, -r * 0.35 * s);
        g.closePath();
      }
      g.fill();
    }

    function step(seconds) {
      const is = latest();
      if (is.ground !== shown) {
        shown = is.ground;
        wave = 0;
        for (const t of tiles) {
          t.old = t.look;
          t.look = colour(t);
        }
        if (isEnd()) aim();
      }
      wave += seconds;
      measured += seconds;
      if (measured > 0.25) measure();
      for (const t of tiles) {
        t.room += (t.space - t.room) * Math.min(1, seconds * 6);
        if (t.age >= 0) t.age += seconds * (1 + is.progress);
        else if (t.turn < is.progress) t.age = 0;
      }
      draw();
    }

    function loop(now) {
      step(Math.min(0.05, (now - last) / 1000));
      last = now;
      frame = requestAnimationFrame(loop);
    }

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
