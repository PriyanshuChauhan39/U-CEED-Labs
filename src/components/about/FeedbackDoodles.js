// Floating line-art around the "Share your feedback" section:
// a friendly stick-figure teacher at a small board, plus feedback
// objects (a speech bubble, a light bulb, rating stars, a paper plane).
// Original drawings in the same style as HeroDoodles: black strokes
// with small blue / yellow accents. Each piece bobs gently
// (.float-soft in globals.css; still for "reduce motion").
// Decorative only — hidden from screen readers.

const INK = "#111";
const BLUE = "#2b7cc1";
const SUN = "#ffcd3c";
const stroke = { fill: "none", stroke: INK, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" };

/** Stick-figure teacher pointing at a small board with a sketch on it. */
function Teacher() {
  return (
    <svg viewBox="0 0 200 170" className="w-full">
      {/* board on an easel */}
      <rect x="92" y="10" width="100" height="72" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path {...stroke} d="M112 82l-8 30M172 82l8 30" />
      {/* sketch on the board: square → arrow → circle, plus text lines */}
      <rect x="104" y="24" width="16" height="16" rx="2" fill="none" stroke={BLUE} strokeWidth="2.5" />
      <path stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" fill="none" d="M124 32h14M134 28l4 4-4 4" />
      <circle cx="150" cy="32" r="8" fill={SUN} stroke={INK} strokeWidth="2.5" />
      <path {...stroke} d="M106 54h44M106 64h30" opacity="0.35" />
      {/* teacher */}
      <circle cx="46" cy="44" r="15" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path {...stroke} d="M40 42v.5M52 42v.5" strokeWidth="3.5" />
      <path {...stroke} d="M40 50c3 3 9 3 12 0" />
      <path {...stroke} d="M44 30c2-4 6-5 9-3" />
      <path {...stroke} d="M46 59v46" strokeWidth="4" />
      {/* arm with pointer reaching the board */}
      <path {...stroke} d="M46 72l22-14" />
      <path stroke={INK} strokeWidth="3" strokeLinecap="round" d="M68 58l34-22" />
      {/* other arm holding a sketchbook */}
      <path {...stroke} d="M46 74l-16 14" />
      <rect x="14" y="84" width="22" height="16" rx="2" fill={SUN} stroke={INK} strokeWidth="2.5" transform="rotate(-12 25 92)" />
      {/* legs */}
      <path {...stroke} d="M46 105l-12 34M46 105l12 34" strokeWidth="3" />
      <path {...stroke} d="M30 139h-8M62 139h8" />
    </svg>
  );
}

/** Speech bubble with "…" (someone sharing their thoughts). */
function SpeechBubble() {
  return (
    <svg viewBox="0 0 90 70" className="w-full">
      <path d="M10 8h70a6 6 0 0 1 6 6v30a6 6 0 0 1-6 6H36l-14 14v-14H10a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="30" cy="29" r="3.5" fill={INK} />
      <circle cx="45" cy="29" r="3.5" fill={INK} />
      <circle cx="60" cy="29" r="3.5" fill={BLUE} />
    </svg>
  );
}

/** Light bulb (an idea or suggestion). */
function Bulb() {
  return (
    <svg viewBox="0 0 70 90" className="w-full">
      <path {...stroke} d="M35 4v6M10 14l5 5M60 14l-5 5M2 38h7M61 38h7" />
      <path d="M35 20a20 20 0 0 0-12 36c3 3 4 6 4 10h16c0-4 1-7 4-10a20 20 0 0 0-12-36z" fill={SUN} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path {...stroke} d="M28 74h14M30 82h10" />
    </svg>
  );
}

/** Three rating stars. */
function Stars() {
  const star = "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z";
  return (
    <svg viewBox="0 0 80 26" className="w-full">
      {[0, 27, 54].map((x, i) => (
        <path key={x} d={star} transform={`translate(${x} 1)`} fill={i < 2 ? SUN : "#fff"} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/** Paper plane with a dashed trail (sending feedback). */
function PaperPlane() {
  return (
    <svg viewBox="0 0 120 70" className="w-full">
      <path {...stroke} d="M6 60c14-2 26-8 36-18" strokeDasharray="4 6" />
      <path d="M46 34L114 6 92 62 74 44z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path {...stroke} d="M114 6L74 44l-4 18 14-12" />
      <path d="M74 44l40-38-30 44z" fill="#eaf3fb" />
    </svg>
  );
}

function Sparkle({ color = INK }) {
  return (
    <svg viewBox="0 0 40 40" className="w-full">
      <path d="M20 2l4.5 13.5L38 20l-13.5 4.5L20 38l-4.5-13.5L2 20l13.5-4.5z" fill={color} />
    </svg>
  );
}

// Kept few, small and near the outer edges so the content stays the focus.
// Position, size, tilt and float delay. `mobile: true` pieces also show
// below large screens (tiny, tucked into the corners).
const PIECES = [
  { art: <Teacher />, className: "left-[0%] top-[22%] w-40", rot: -3, d: 0 },
  { art: <SpeechBubble />, className: "right-[2%] top-[8%] w-20 max-lg:right-[2%] max-lg:top-[2%] max-lg:w-12", rot: 6, d: 500, mobile: true },
  { art: <Bulb />, className: "right-[4%] top-[48%] w-12", rot: 12, d: 1100 },
  { art: <PaperPlane />, className: "right-[0%] bottom-[4%] w-28", rot: -6, d: 300 },
  { art: <Stars />, className: "left-[2%] bottom-[6%] w-20 max-lg:left-[3%] max-lg:bottom-[2%] max-lg:w-14", rot: -4, d: 1400, mobile: true },
  { art: <Sparkle color={BLUE} />, className: "left-[14%] top-[6%] w-5", rot: 0, d: 200 },
];

export default function FeedbackDoodles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-85">
      {PIECES.map((p, i) => (
        <div key={i} className={`absolute ${p.className} ${p.mobile ? "" : "hidden lg:block"}`}>
          <div className="float-soft" style={{ "--rot": `${p.rot}deg`, "--d": `${p.d}ms` }}>
            {p.art}
          </div>
        </div>
      ))}
    </div>
  );
}
