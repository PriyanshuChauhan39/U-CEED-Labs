// The lanyard of the creator's ID card: a woven strap, pinned at the top, and
// the metal ring and swivel hook it holds. Drawn at 0.62 of its units
// (viewBox), over the full width of the card (250px). In units, the card's top
// edge is at y = 204 and its slot reaches from 216 to 232.
// It comes in two layers: LanyardBack lies behind the card, and LanyardFront
// draws the hook over it, except where the card covers the hook: between its
// top edge and the slot, on the left. That makes the hook go through.

const INK = "var(--color-ink)";
const STEEL = "#cfd3dc";
const SHADE = "#9aa0ae";

/** Twelve pointed star around 0,0, 100 units in radius. */
export const STAR = `M${Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 ? 56 : [100, 88, 96][(i / 2) % 3];
  const a = (i * Math.PI) / 12;
  return `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
}).join("L")}Z`;

const SVG = { "aria-hidden": true, viewBox: "-46.6 44 403.2 192", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

export function LanyardBack() {
  return (
    <svg {...SVG} className="block w-full overflow-visible">
      <Hook />
      {/* The strap, its top edge cut in a zigzag */}
      <path d="M131 51l6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5V136H131z" fill="var(--color-sun)" stroke={INK} strokeWidth="2.8" />
      <path d={STAR} transform="translate(155 94) scale(0.13)" fill={INK} />
      {/* Folded over the ring and riveted */}
      <path d="M131 115H179" stroke={INK} strokeWidth="2" />
      <circle cx="155" cy="125.5" r="4.6" fill={STEEL} stroke={INK} strokeWidth="2" />
      {/* The pin */}
      <circle cx="155" cy="66" r="7.6" fill={INK} />
      <path d="M151 65c.6-1.8 1.8-2.7 3.4-3" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

export function LanyardFront() {
  return (
    <svg {...SVG} className="pointer-events-none absolute inset-x-0 top-0 block w-full">
      <clipPath id="lanyard-front">
        <path d="M-46.6 140H356.6V236H-46.6V216H158V204H-46.6z" />
      </clipPath>
      <g clipPath="url(#lanyard-front)">
        <Hook />
      </g>
    </svg>
  );
}

/** A steel rod: dark edge, steel, and a line of light. */
function Rod({ d, width }) {
  return (
    <>
      <path d={d} stroke={INK} strokeWidth={width + 4.4} />
      <path d={d} stroke={STEEL} strokeWidth={width} />
      <path d={d} stroke="#fff" strokeWidth={width * 0.26} transform="translate(-1.1 -0.8)" />
    </>
  );
}

function Hook() {
  return (
    <>
      {/* The ring the strap holds */}
      <Rod width={4.8} d="M129 131C122 134 119 139 123 145L137 157C140 160 143 161 147 161H163C167 161 170 160 173 157L187 145C191 139 188 134 181 131Z" />
      {/* The little lever, the bow of the hook and its gate */}
      <path d="M170 189l12-3a4 4 0 0 1 2.5 7.6l-11 3.8z" fill={SHADE} stroke={INK} strokeWidth="2.2" />
      <Rod width={7.6} d="M162 180C177 189 180 205 174 216C168 227 150 227 146 215" />
      <Rod width={5} d="M149 182L144.5 208" />
      <path d="M147 170h16l6 15c-6 5-22 5-28 0z" fill={STEEL} stroke={INK} strokeWidth="2.4" />
      <path d="M150.5 174l-3.6 9" stroke="#fff" strokeWidth="2.4" />
      <path d="M161 175l3 8" stroke={SHADE} strokeWidth="2.4" />
      {/* The swivel */}
      <rect x="143" y="155" width="24" height="15" rx="4" fill={STEEL} stroke={INK} strokeWidth="2.4" />
      <path d="M148 159.5h9" stroke="#fff" strokeWidth="2.4" />
      <path d="M148 166h14" stroke={SHADE} strokeWidth="2" />
    </>
  );
}
