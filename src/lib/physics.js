// ─────────────────────────────────────────────────────────────
// A very small physics world for the footer letters: solid shapes that
// fall, bump into each other, pile up and can be dragged.
//
//   const world = createWorld(width, height);
//   const body = world.add({ points, x, y, angle });   // points: convex outline
//   world.step(1 / 120);                               // move time forward
//   const m = world.mover({ points, x, y });           // pushes others, is never pushed
//   m.tx = 200;                                        // … and goes to this x
//   m.remove();
//   body.x, body.y, body.angle                         // where to draw it
//
// How it works, in short: every step applies gravity, finds which shapes
// overlap (separating-axis test), pushes the touching corners apart with
// small impulses, then moves everything.
// ─────────────────────────────────────────────────────────────

const GRAVITY = 2600; // px per second²
const FRICTION = 0.55;
const BOUNCE = 0.28;
const REST = 26; // px per second: slower than this counts as resting
const ROUNDS = 12; // how often the pushes are refined per step

const cross = (ax, ay, bx, by) => ax * by - ay * bx;

export function createWorld(width, height) {
  const bodies = [];
  const far = 4000;
  // The floor and the side walls never move (mass 0 = immovable).
  const solids = [
    wall([[-far, height], [width + far, height], [width + far, height + far], [-far, height + far]]),
    wall([[-far, -far], [0, -far], [0, height + far], [-far, height + far]]),
    wall([[width, -far], [width + far, -far], [width + far, height + far], [width, height + far]]),
  ];
  const movers = new Set();
  let grab = null; // { body, px, py (grip on the body), x, y (pointer) }

  function add({ points, x, y, angle = 0, spin = 0 }) {
    const body = { ...shape(points), x, y, angle, vx: 0, vy: 0, w: spin };
    place(body);
    bodies.push(body);
    return body;
  }

  function mover({ points, x, y }) {
    const body = { ...wall(points), x, y, tx: x, remove: () => movers.delete(body) };
    place(body);
    movers.add(body);
    return body;
  }

  function step(dt) {
    for (const m of movers) m.vx = (m.tx - m.x) * 60;
    for (const b of bodies) {
      b.vy += GRAVITY * dt;
      b.vx *= 1 - 0.25 * dt;
      b.w *= 1 - 0.9 * dt;
    }
    if (grab) pull(grab, dt);

    const contacts = [];
    for (let i = 0; i < bodies.length; i++) {
      for (const s of solids) collide(bodies[i], s, contacts);
      for (const m of movers) collide(bodies[i], m, contacts);
      for (let j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j], contacts);
    }
    for (const c of contacts) prepare(c, dt);
    for (let r = 0; r < ROUNDS; r++) for (const c of contacts) solve(c);

    // Shapes that touch something and barely move come to rest, so a big
    // pile does not creep for ever.
    for (const b of new Set(contacts.flatMap((c) => [c.a, c.b]))) {
      if (grab || !b.im || Math.hypot(b.vx, b.vy) + Math.abs(b.w) * b.radius > REST) continue;
      b.vx *= 0.9;
      b.vy *= 0.9;
      b.w *= 0.9;
    }

    for (const b of [...bodies, ...movers]) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.w * dt;
      place(b);
    }
  }

  return {
    bodies,
    add,
    step,
    mover,
    clearMovers: () => movers.clear(),
    /** Take hold of a body at a point. */
    grab(body, x, y) {
      const c = Math.cos(-body.angle);
      const s = Math.sin(-body.angle);
      const dx = x - body.x;
      const dy = y - body.y;
      grab = { body, px: dx * c - dy * s, py: dx * s + dy * c, x, y };
    },
    drag(x, y) {
      if (grab) Object.assign(grab, { x, y });
    },
    release() {
      grab = null;
    },
    isHolding: () => grab !== null,
    /** How lively the world is: the fastest movement, in px per second. */
    energy: () => Math.max(0, ...bodies.map((b) => Math.hypot(b.vx, b.vy) + Math.abs(b.w) * b.radius)),
  };
}

// ── Shapes ──

function shape(points) {
  let area = 0;
  let inertia = 0;
  points.forEach(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length];
    const c = cross(ax, ay, bx, by);
    area += c / 2;
    inertia += (c * (ax * ax + ax * bx + bx * bx + ay * ay + ay * by + by * by)) / 12;
  });
  const radius = Math.max(...points.map(([x, y]) => Math.hypot(x, y)));
  return { points, radius, im: 1 / area, ii: 1 / inertia, world: [], normals: [] };
}

function wall(points) {
  const body = { points, im: 0, ii: 0, x: 0, y: 0, angle: 0, vx: 0, vy: 0, w: 0, world: [], normals: [], radius: Infinity };
  place(body);
  return body;
}

/** Work out the outline and its outward directions at the current position. */
function place(b) {
  const c = Math.cos(b.angle);
  const s = Math.sin(b.angle);
  b.world = b.points.map(([x, y]) => [b.x + x * c - y * s, b.y + x * s + y * c]);
  b.normals = b.world.map(([ax, ay], i) => {
    const [bx, by] = b.world[(i + 1) % b.world.length];
    const l = Math.hypot(bx - ax, by - ay);
    return [(by - ay) / l, -(bx - ax) / l];
  });
}

// ── Finding contacts ──

/** The side of `a` that is furthest from `b`. depth > 0 means a gap. */
function widestSide(a, b) {
  let best = { gap: -Infinity, side: 0 };
  for (let i = 0; i < a.world.length; i++) {
    const [nx, ny] = a.normals[i];
    const [px, py] = a.world[i];
    let gap = Infinity;
    for (const [x, y] of b.world) gap = Math.min(gap, (x - px) * nx + (y - py) * ny);
    if (gap > best.gap) best = { gap, side: i };
  }
  return best;
}

function collide(a, b, contacts) {
  if (b.im && Math.hypot(a.x - b.x, a.y - b.y) > a.radius + b.radius) return;
  const sa = widestSide(a, b);
  if (sa.gap > 0) return;
  const sb = widestSide(b, a);
  if (sb.gap > 0) return;

  // The "reference" side is the one with the least overlap; the facing side
  // of the other shape is clipped to it. What is left are the contacts.
  const flip = sb.gap > sa.gap + 0.5;
  const ref = flip ? b : a;
  const inc = flip ? a : b;
  const side = flip ? sb.side : sa.side;
  const [nx, ny] = ref.normals[side];
  let facing = 0;
  let least = Infinity;
  inc.normals.forEach(([x, y], i) => {
    const d = x * nx + y * ny;
    if (d < least) {
      least = d;
      facing = i;
    }
  });
  const p1 = ref.world[side];
  const p2 = ref.world[(side + 1) % ref.world.length];
  let pts = [inc.world[facing], inc.world[(facing + 1) % inc.world.length]];
  const tx = -ny;
  const ty = nx;
  pts = clip(pts, tx, ty, Math.max(p1[0] * tx + p1[1] * ty, p2[0] * tx + p2[1] * ty));
  pts = clip(pts, -tx, -ty, Math.max(-p1[0] * tx - p1[1] * ty, -p2[0] * tx - p2[1] * ty));

  const sign = flip ? -1 : 1; // the direction always points from a to b
  for (const [x, y] of pts) {
    const depth = -((x - p1[0]) * nx + (y - p1[1]) * ny);
    if (depth >= 0) contacts.push({ a, b, x, y, nx: nx * sign, ny: ny * sign, depth, pn: 0, pt: 0 });
  }
}

/** Keep the part of a line segment where p · n ≤ limit. */
function clip(pts, nx, ny, limit) {
  if (pts.length < 2) return pts;
  const d = pts.map(([x, y]) => x * nx + y * ny - limit);
  const out = pts.filter((_, i) => d[i] <= 0);
  if (d[0] * d[1] < 0) {
    const t = d[0] / (d[0] - d[1]);
    out.push([pts[0][0] + (pts[1][0] - pts[0][0]) * t, pts[0][1] + (pts[1][1] - pts[0][1]) * t]);
  }
  return out;
}

// ── Pushing apart ──

function prepare(c, dt) {
  const { a, b, nx, ny } = c;
  c.ax = c.x - a.x;
  c.ay = c.y - a.y;
  c.bx = c.x - b.x;
  c.by = c.y - b.y;
  const mass = (dx, dy) => a.im + b.im + cross(c.ax, c.ay, dx, dy) ** 2 * a.ii + cross(c.bx, c.by, dx, dy) ** 2 * b.ii;
  c.mn = 1 / mass(nx, ny);
  c.mt = 1 / mass(-ny, nx);
  const [vx, vy] = speedBetween(c);
  const vn = vx * nx + vy * ny;
  // Overlaps are undone gently; only real impacts bounce.
  c.target = Math.min(220, (0.18 / dt) * Math.max(0, c.depth - 0.6)) + (vn < -140 ? -BOUNCE * vn : 0);
}

function speedBetween({ a, b, ax, ay, bx, by }) {
  return [b.vx - b.w * by - a.vx + a.w * ay, b.vy + b.w * bx - a.vy - a.w * ax];
}

function push(c, px, py) {
  const { a, b } = c;
  a.vx -= px * a.im;
  a.vy -= py * a.im;
  a.w -= cross(c.ax, c.ay, px, py) * a.ii;
  b.vx += px * b.im;
  b.vy += py * b.im;
  b.w += cross(c.bx, c.by, px, py) * b.ii;
}

function solve(c) {
  let [vx, vy] = speedBetween(c);
  const pn = Math.max(0, c.pn + (c.target - (vx * c.nx + vy * c.ny)) * c.mn);
  push(c, (pn - c.pn) * c.nx, (pn - c.pn) * c.ny);
  c.pn = pn;

  [vx, vy] = speedBetween(c);
  const grip = FRICTION * c.pn;
  const pt = Math.min(grip, Math.max(-grip, c.pt - (vy * c.nx - vx * c.ny) * c.mt));
  push(c, -(pt - c.pt) * c.ny, (pt - c.pt) * c.nx);
  c.pt = pt;
}

/** A dragged body follows the pointer like it hangs on a short spring. */
function pull({ body: b, px, py, x, y }, dt) {
  const c = Math.cos(b.angle);
  const s = Math.sin(b.angle);
  const rx = px * c - py * s;
  const ry = px * s + py * c;
  const wantX = Math.max(-3200, Math.min(3200, (x - b.x - rx) * 14));
  const wantY = Math.max(-3200, Math.min(3200, (y - b.y - ry) * 14));
  const gx = wantX - (b.vx - b.w * ry);
  const gy = wantY - (b.vy + b.w * rx);
  const m = 1 / (b.im + (rx * rx + ry * ry) * b.ii);
  const k = Math.min(1, 30 * dt);
  b.vx += gx * m * k * b.im * 2;
  b.vy += gy * m * k * b.im * 2;
  b.w += cross(rx, ry, gx * m * k, gy * m * k) * b.ii;
  b.w *= 1 - 3 * dt;
}
