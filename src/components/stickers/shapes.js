// Outlines for the stickers, drawn around (0, 0).
// Each one returns { d, hull }: the svg path, and the simple outline the
// footer's physics uses (corners in clockwise order, see lib/physics.js).

// The tiny extra makes the server and the browser round ties the same way.
const r1 = (n) => Math.round(n * 10 + 1e-4) / 10;
const path = (points) => `M${points.map((p) => p.map(r1).join(" ")).join("L")}Z`;

/** `count` points at even distances along an ellipse. */
function around(rx, ry, count, start = 0) {
  const fine = Array.from({ length: 721 }, (_, i) => {
    const a = (i / 720) * Math.PI * 2 + start;
    return [Math.cos(a) * rx, Math.sin(a) * ry];
  });
  const steps = fine.map(([x, y], i) => (i ? Math.hypot(x - fine[i - 1][0], y - fine[i - 1][1]) : 0));
  const total = steps.reduce((a, b) => a + b);
  const out = [];
  let walked = 0;
  fine.forEach((p, i) => {
    walked += steps[i];
    if (out.length < count && walked + 1e-4 >= (out.length / count) * total) out.push(p);
  });
  return out;
}
const outline = (rx, ry) => around(rx, ry, 18).map((p) => p.map(r1));

export const oval = (rx, ry) => ({
  d: `M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0Z`,
  hull: outline(rx, ry),
});

/** Pointed edge, like a price sticker. `depth`: how deep the teeth go. */
export const burst = (rx, ry, teeth, depth) => ({
  d: path(around(rx, ry, teeth * 2).map(([x, y], i) => (i % 2 ? [x * (1 - depth / rx), y * (1 - depth / ry)] : [x, y]))),
  hull: outline(rx, ry),
});

/** Soft wavy edge, like a biscuit. */
export function scallop(r, waves, depth) {
  const at = (i, radius) => {
    const a = (i / (waves * 2)) * Math.PI * 2;
    return `${r1(Math.cos(a) * radius)} ${r1(Math.sin(a) * radius)}`;
  };
  // Curves through the half-way points, pulled out and in by turns.
  const middle = r - depth / 2;
  let d = `M${at(-0.5, middle)}`;
  for (let i = 0; i < waves * 2; i++) d += `Q${at(i, i % 2 ? r - depth * 1.5 : r + depth * 0.5)} ${at(i + 0.5, middle)}`;
  return { d: `${d}Z`, hull: outline(r, r) };
}

/** Rectangle with round corners: radius `l` on the left, `r` on the right. */
export function card(w, h, l, r = l) {
  const x = w / 2;
  const y = h / 2;
  const cut = (n) => n * 0.3; // the physics cuts each corner off
  return {
    d: `M${l - x} ${-y}H${x - r}A${r} ${r} 0 0 1 ${x} ${r - y}V${y - r}A${r} ${r} 0 0 1 ${x - r} ${y}H${l - x}A${l} ${l} 0 0 1 ${-x} ${y - l}V${l - y}A${l} ${l} 0 0 1 ${l - x} ${-y}Z`,
    hull: [
      [-x, -y + l], [-x + cut(l), -y + cut(l)], [-x + l, -y],
      [x - r, -y], [x - cut(r), -y + cut(r)], [x, -y + r],
      [x, y - r], [x - cut(r), y - cut(r)], [x - r, y],
      [-x + l, y], [-x + cut(l), y - cut(l)], [-x, y - l],
    ].filter(([a, b], i, all) => i === 0 || Math.hypot(a - all[i - 1][0], b - all[i - 1][1]) > 0.5),
  };
}
