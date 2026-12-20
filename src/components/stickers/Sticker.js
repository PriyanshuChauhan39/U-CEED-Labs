// Sticker — a flat vinyl sticker. Used for the social links on /resources
// and, with a few design sayings, in the footer pile.
//
//   <Sticker name="youtube" className="w-full" />
//
// To add one: give STICKERS a new entry with its size (w × h), a shape from
// shapes.js, a colour, and what is printed on it. (0, 0) is the middle.
// Small movements: the "stk-…" classes in globals.css.

import { useId } from "react";
import { burst, card, oval, scallop } from "./shapes";

export const VINYL = {
  orange: "var(--color-orange)",
  blue: "var(--color-blue)",
  pink: "var(--color-candy)",
  green: "var(--color-green)",
  yellow: "var(--color-sun)",
  lilac: "var(--color-violet)",
  lime: "var(--color-lime)",
};
const INK = "var(--color-ink)";
const PAPER = "var(--color-paper)";

/** Words, centred on x. `light`: the quieter second half of a pair. */
function Word({ children, y, x = 0, size, fill = INK, light, ...rest }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} fontWeight={light ? 500 : 900} letterSpacing="-0.045em" {...rest}>
      {children}
    </text>
  );
}

/** Words running round the edge, slowly turning. */
function Ring({ children, r, size }) {
  const id = useId();
  return (
    <g className="stk-turn">
      <path id={id} d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0A${r} ${r} 0 0 1 ${-r} 0`} fill="none" />
      <text fontSize={size} fontWeight="800" fill={INK}>
        <textPath href={`#${id}`} textLength={Math.round(Math.PI * 2 * r) - 1}>
          {children}
        </textPath>
      </text>
    </g>
  );
}

export const STICKERS = {
  // ── Social profiles ──
  youtube: {
    w: 212,
    h: 100,
    shape: burst(106, 50, 46, 6),
    fill: VINYL.orange,
    art: (
      <>
        <g className="stk-beat" style={{ transformOrigin: "-64px 0" }}>
          <rect x="-83" y="-13.5" width="38" height="27" rx="8" fill={INK} />
          <path d="M-69 -7L-57 0L-69 7Z" fill={VINYL.orange} stroke={VINYL.orange} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        <Word x={24} y={10.5} size={30}>
          YouTube
        </Word>
      </>
    ),
  },
  instagram: {
    w: 124,
    h: 124,
    shape: scallop(61, 14, 5),
    fill: VINYL.pink,
    art: (
      <>
        <Ring r={39} size={14.5}>
          INSTAGRAM ✦ INSTAGRAM ✦
        </Ring>
        <rect x="-20" y="-20" width="40" height="40" rx="12.5" fill={INK} />
        <circle r="9" fill="none" stroke={VINYL.pink} strokeWidth="4.5" />
        <circle cx="12" cy="-12" r="2.6" fill={VINYL.pink} />
      </>
    ),
  },
  telegram: {
    w: 168,
    h: 96,
    shape: oval(84, 48),
    fill: VINYL.blue,
    art: (
      <>
        <ellipse rx="77" ry="41" fill="none" stroke={PAPER} strokeWidth="1.3" />
        <Word y={20} size={30} fill={PAPER} light>
          Telegram
        </Word>
        <path className="stk-fly" d="M-13 -20L16 -33L7 -8L0 -15L-5 -9L-5 -18L11 -29L-8 -17Z" fill={VINYL.yellow} stroke={VINYL.yellow} strokeWidth="1.5" strokeLinejoin="round" />
      </>
    ),
  },
  discord: {
    w: 124,
    h: 104,
    shape: card(124, 104, 38),
    fill: VINYL.lilac,
    art: (
      <>
        {[-21, 21].map((x) => (
          <g key={x} transform={`translate(${x} -15)`}>
            <g className="stk-blink">
              <ellipse rx="18.5" ry="23" fill={PAPER} stroke={INK} strokeWidth="3.5" />
              <circle className="stk-look" r="9" cy="3" fill={INK} />
            </g>
          </g>
        ))}
        <Word y={37} size={25}>
          Discord
        </Word>
      </>
    ),
  },
  linkedin: {
    w: 158,
    h: 96,
    shape: card(158, 96, 15),
    fill: VINYL.green,
    art: (
      <>
        <Word y={-25.5} size={15.5} letterSpacing="-0.01em">
          HELLO, I&rsquo;M ON
        </Word>
        <rect x="-70" y="-15" width="140" height="54" rx="8" fill={PAPER} />
        <Word y={22} size={29} light>
          LinkedIn
        </Word>
      </>
    ),
  },
  behance: {
    w: 164,
    h: 66,
    shape: card(164, 66, 33, 5),
    fill: VINYL.yellow,
    art: (
      <>
        <circle cx="-54" r="8.5" fill={VINYL.orange} />
        <Word x={19} y={9.5} size={27}>
          Behance
        </Word>
      </>
    ),
  },
  x: {
    w: 112,
    h: 112,
    shape: burst(56, 56, 18, 13),
    fill: INK,
    spin: true,
    art: <path d="M-13 -16L13 16M13 -16L-13 16" stroke={PAPER} strokeWidth="8.5" strokeLinecap="round" />,
  },

  // ── Homepage ──
  partB: {
    w: 116,
    h: 116,
    shape: burst(58, 58, 20, 8),
    fill: VINYL.pink,
    spin: true,
    art: (
      <>
        <Word y={-6} size={22} light>
          Full
        </Word>
        <Word y={20} size={28}>
          Part B
        </Word>
      </>
    ),
  },

  // ── Design sayings (footer) ──
  less: {
    w: 160,
    h: 100,
    shape: oval(80, 50),
    fill: VINYL.green,
    art: (
      <>
        <ellipse rx="73" ry="43" fill="none" stroke={INK} strokeWidth="1.3" />
        <Word y={-1} size={28}>
          Less,
        </Word>
        <Word y={24} size={25} light>
          but better.
        </Word>
      </>
    ),
  },
  code: {
    w: 172,
    h: 74,
    shape: card(172, 74, 14),
    fill: VINYL.lime,
    art: (
      <>
        {[0, 1, 2].map((n) => (
          <circle key={n} cx={-70 + n * 11} cy="-22" r="3.4" fill={INK} />
        ))}
        <text x="-73" y="15" fontSize="17" fontWeight="700" fill={INK} style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace" }} textLength="136" lengthAdjust="spacingAndGlyphs">
          margin: 0 auto;
        </text>
        <rect className="stk-caret" x="67" y="0" width="3" height="19" fill={INK} />
      </>
    ),
  },
  sketch: {
    w: 128,
    h: 128,
    shape: burst(64, 64, 22, 8),
    fill: VINYL.yellow,
    spin: true,
    art: (
      <>
        <Word y={-3} size={27}>
          Sketch
        </Word>
        <Word y={23} size={26} light>
          first.
        </Word>
      </>
    ),
  },
};

export default function Sticker({ name, className = "", style }) {
  const { w, h, shape, fill, art, spin } = STICKERS[name];
  return (
    <svg aria-hidden="true" viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} className={`sticker font-body block overflow-visible ${className}`} style={style}>
      <path d={shape.d} fill={fill} className={spin ? "stk-turn" : undefined} />
      {art}
    </svg>
  );
}
