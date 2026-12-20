"use client";

// LiveGrid — moving graph paper. The sheet glides
// diagonally, and question markers pop up in its squares and fade again. On
// black, the lines also light up near the pointer; on touch screens that light
// wanders about where the reader looks. Behind anything marked data-quiet the
// markers stay faint, so text is easy to read. Behind data-quiet="clear"
// (blocks of small text) the lines turn pale as well.
// It rests while off screen and stands still for "reduce motion".
//   <LiveGrid />      fills one black section
//   <LiveGrid page /> lies behind a whole white page: it is as tall as the
//                     window and stays in view, while its sheet scrolls along.
//                     Calmer: slower, fewer markers. Fades out at the end
//                     of the page, unless fade={false}.
// Both go into a box that is `relative isolate`.

import { useEffect, useRef } from "react";

const CELL = 32;
// drift: px per second. every: seconds between two markers on a wide screen.
// life: seconds a marker stays. strength, faint: its opacity, and the share
// of it that is left behind text.
const DARK = { drift: [-20, -10], every: 0.28, life: 1.8, strength: 0.34, faint: 0.12, colours: ["#ffc531", "#d8dcfd", "#d3f06c", "#ff6b12"], ink: "255 255 255", line: 0.11, glow: 0.4 };
const LIGHT = { drift: [-9, -5], every: 0.42, life: 3.6, strength: 0.9, faint: 0, colours: ["#ffc531", "#c3c9fb", "#c9ec55", "#ffb8ea"], ink: "10 10 10", line: 0.065 };

// data-quiet="clear": the share of the lines and of the markers that is left,
// enough to see them move. Pale up to CLEAR px around the box, back in full
// at EDGE px.
const PALE = { lines: 0.45, markers: 0.16 };
const CLEAR = 64;
const EDGE = 140;

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// The soft shape that rubs the lines pale. Drawn at a quarter of its size, as
// it is blurred anyway; only the shadow of the box is in the picture.
function eraser([left, top, right, bottom]) {
  const width = right - left + EDGE * 2;
  const height = bottom - top + EDGE * 2;
  const image = document.createElement("canvas");
  image.width = Math.ceil(width / 4);
  image.height = Math.ceil(height / 4);
  const g = image.getContext("2d");
  const inset = (EDGE - CLEAR) / 4;
  g.shadowColor = `rgb(0 0 0 / ${1 - PALE.lines})`;
  g.shadowBlur = 18;
  g.shadowOffsetX = image.width;
  g.fillRect(inset - image.width, inset, image.width - inset * 2, image.height - inset * 2);
  return [image, left - EDGE, top - EDGE, width, height];
}

export default function LiveGrid({ page = false, fade = true, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const look = page ? LIGHT : DARK;
    const canvas = ref.current;
    const host = page ? canvas.parentElement.parentElement : canvas.parentElement;
    const g = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none)");
    let width = 0;
    let height = 0;
    let rest = 0; // seconds until the next marker
    let stamps = [];
    let sheet = [0, 0]; // how far the sheet has moved
    let pointer = null;
    let frame = 0;
    let last = 0;
    let visible = false;
    let quiet = []; // boxes the markers go faint in
    let erasers = []; // and those the lines turn pale in
    let down = 0; // how far the canvas has come down its box (page)

    function addStamp() {
      const x = Math.floor((Math.random() * width - sheet[0]) / CELL);
      const y = Math.floor((Math.random() * height + down - sheet[1]) / CELL);
      stamps.push({ at: [x, y], shape: pick(["up", "down", "round", "square"]), colour: pick(look.colours), age: 0 });
    }

    function resize() {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      const { left, top } = host.getBoundingClientRect();
      const boxes = (selector) =>
        [...host.querySelectorAll(selector)].map((el) => {
          const r = el.getBoundingClientRect();
          return [r.left - left, r.top - top, r.right - left, r.bottom - top, el.dataset.quiet === "clear" ? PALE.markers : look.faint];
        });
      quiet = boxes("[data-quiet]");
      erasers = boxes('[data-quiet="clear"]').map(eraser);
      stamps = [];
      draw();
    }

    // 1 in the open, down to the box's own share behind text
    function calm(x, y) {
      let least = 1;
      for (const [left, top, right, bottom, faint] of quiet) {
        const away = Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
        least = Math.min(least, faint + ((1 - faint) * away) / 56);
      }
      return least;
    }

    function marker(shape, x, y, r) {
      g.beginPath();
      if (shape === "round") g.arc(x, y, r, 0, Math.PI * 2);
      else if (shape === "square") g.rect(x - r, y - r, r * 2, r * 2);
      else {
        const s = shape === "up" ? 1 : -1;
        g.moveTo(x, y - r * 1.15 * s);
        g.lineTo(x + r, y - r * 0.35 * s);
        g.lineTo(x + r, y + r * s);
        g.lineTo(x - r, y + r * s);
        g.lineTo(x - r, y - r * 0.35 * s);
        g.closePath();
      }
      g.fill();
    }

    function draw() {
      if (page) down = canvas.getBoundingClientRect().top - host.getBoundingClientRect().top;
      g.clearRect(0, 0, width, height);
      const ox = ((sheet[0] % CELL) + CELL) % CELL;
      const oy = (((sheet[1] - down) % CELL) + CELL) % CELL;
      const lines = new Path2D();
      for (let x = ox; x < width; x += CELL) {
        lines.moveTo(x, 0);
        lines.lineTo(x, height);
      }
      for (let y = oy; y < height; y += CELL) {
        lines.moveTo(0, y);
        lines.lineTo(width, y);
      }
      g.globalAlpha = 1;
      g.lineWidth = 1;
      g.strokeStyle = `rgb(${look.ink} / ${look.line})`;
      g.stroke(lines);
      if (pointer) {
        const glow = g.createRadialGradient(...pointer, 0, ...pointer, 190);
        glow.addColorStop(0, `rgb(${look.ink} / ${look.glow})`);
        glow.addColorStop(1, `rgb(${look.ink} / 0)`);
        g.strokeStyle = glow;
        g.stroke(lines);
      }
      g.globalCompositeOperation = "destination-out";
      for (const [image, x, y, w, h] of erasers) g.drawImage(image, x, y - down, w, h);
      g.globalCompositeOperation = "source-over";

      for (const s of stamps) {
        const grow = Math.min(1, s.age / 0.18);
        const x = (s.at[0] + 0.5) * CELL + sheet[0];
        const y = (s.at[1] + 0.5) * CELL + sheet[1];
        g.globalAlpha = look.strength * Math.max(0, 1 - s.age / look.life) * calm(x, y);
        g.fillStyle = s.colour;
        marker(s.shape, x, y - down, 10 * grow);
      }
    }

    function loop(now) {
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      sheet = [sheet[0] + look.drift[0] * seconds, sheet[1] + look.drift[1] * seconds];
      rest -= seconds;
      if (rest <= 0) {
        addStamp();
        rest = look.every * Math.max(1, 1200 / width) * (0.6 + Math.random() * 0.8);
      }
      for (const s of stamps) s.age += seconds;
      stamps = stamps.filter((s) => s.age < look.life);
      if (look.glow && touch.matches) pointer = [width * (0.5 + 0.34 * Math.sin(now / 2300)), window.innerHeight * (0.47 + 0.16 * Math.sin(now / 3700)) - canvas.getBoundingClientRect().top];
      draw();
      frame = requestAnimationFrame(loop);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (!visible || still.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }

    function onPointer(e) {
      const box = canvas.getBoundingClientRect();
      const at = [e.clientX - box.left, e.clientY - box.top];
      pointer = e.pointerType === "mouse" && at[1] > 0 && at[1] < height ? at : null;
    }

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    sizes.observe(canvas);
    if (page) sizes.observe(host);
    // Standing still, the sheet must still scroll with the page
    const onScroll = () => still.matches && draw();
    if (page) window.addEventListener("scroll", onScroll, { passive: true });
    views.observe(canvas);
    still.addEventListener("change", update);
    if (look.glow) window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      still.removeEventListener("change", update);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [page]);

  if (page)
    return (
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${fade ? "[mask-image:linear-gradient(to_bottom,black_calc(100%-220px),transparent)]" : ""} ${className}`}>
        <canvas ref={ref} className="sticky top-0 block h-svh w-full" />
      </div>
    );
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] ${className}`}
    />
  );
}
