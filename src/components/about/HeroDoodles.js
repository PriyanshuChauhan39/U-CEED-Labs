// Floating line-art around the About hero: design-exam stationery drawn
// in black strokes with small blue / yellow accents. Each piece bobs
// gently (.float-soft in globals.css; still for "reduce motion").
// Decorative only — hidden from screen readers.

const INK = "#111";
const BLUE = "#2b7cc1";
const SUN = "#ffcd3c";
const stroke = { fill: "none", stroke: INK, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" };

function Pencil() {
  return (
    <svg viewBox="0 0 140 40" className="w-full">
      <rect x="22" y="9" width="86" height="22" rx="2" fill={SUN} stroke={INK} strokeWidth="2.5" />
      <rect x="6" y="9" width="16" height="22" rx="5" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path {...stroke} d="M108 9l26 11-26 11" />
      <path d="M126 17l8 3-8 3z" fill={INK} />
    </svg>
  );
}

function Stopwatch() {
  return (
    <svg viewBox="0 0 80 92" className="w-full">
      <path {...stroke} d="M33 6h14M40 6v10M62 22l6-6" />
      <circle {...stroke} cx="40" cy="52" r="34" />
      <path d="M40 52V22a30 30 0 0 1 26 15z" fill={BLUE} opacity="0.9" />
      <path {...stroke} d="M40 52V30M40 52l14 8" />
      <circle cx="40" cy="52" r="3.5" fill={INK} />
    </svg>
  );
}

function Sketchbook() {
  return (
    <svg viewBox="0 0 100 120" className="w-full">
      <rect x="6" y="12" width="88" height="102" rx="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
      {[18, 32, 46, 60, 74].map((x) => (
        <path key={x} {...stroke} d={`M${x} 6v12`} />
      ))}
      <path {...stroke} d="M30 74l20-11 20 11-20 11z M30 74V52l20-11 20 11v22 M50 41v22" />
      <path stroke={BLUE} strokeWidth="3" strokeLinecap="round" d="M20 30h26" />
    </svg>
  );
}

function ExamScreen() {
  return (
    <svg viewBox="0 0 130 100" className="w-full">
      <rect x="6" y="6" width="118" height="74" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path d="M8.5 8.5h113v12h-113z" fill={INK} />
      <rect x="14" y="11" width="22" height="5" rx="2.5" fill={SUN} />
      <path {...stroke} d="M16 34h52M16 44h40M16 54h46" opacity="0.35" />
      <circle cx="94" cy="40" r="6" fill={BLUE} />
      <circle cx="110" cy="40" r="6" fill="none" stroke={INK} strokeWidth="2" />
      <circle cx="94" cy="58" r="6" fill={SUN} stroke={INK} strokeWidth="2" />
      <path {...stroke} d="M52 80l-6 14h38l-6-14" />
    </svg>
  );
}

function SetSquare() {
  return (
    <svg viewBox="0 0 100 100" className="w-full">
      <path d="M8 92V8l84 84z" fill="#eaf3fb" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path {...stroke} d="M24 76V46l30 30z" />
      {[22, 34, 46, 58, 70].map((y) => (
        <path key={y} {...stroke} d={`M8 ${y}h7`} />
      ))}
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

// Position, size, tilt and float delay for each piece.
// `mobile: true` pieces also show below large screens (smaller, tucked into corners).
const PIECES = [
  { art: <Pencil />, className: "left-[2%] top-[18%] w-36", rot: -18, d: 0 },
  { art: <Stopwatch />, className: "right-[4%] top-[10%] w-20 max-lg:right-[2%] max-lg:top-[2%] max-lg:w-12", rot: 10, d: 700, mobile: true },
  { art: <Sketchbook />, className: "left-[6%] bottom-[6%] w-24", rot: -8, d: 1400 },
  { art: <ExamScreen />, className: "right-[0%] bottom-[0%] w-28", rot: 6, d: 400 },
  { art: <SetSquare />, className: "left-[22%] top-[2%] w-14 max-lg:left-[2%] max-lg:top-[4%] max-lg:w-10", rot: 14, d: 1000, mobile: true },
  { art: <Sparkle color={BLUE} />, className: "right-[24%] top-[4%] w-6", rot: 0, d: 300 },
  { art: <Sparkle color={SUN} />, className: "left-[12%] bottom-[38%] w-5 max-lg:left-[4%] max-lg:bottom-[4%]", rot: 0, d: 1200, mobile: true },
  { art: <Sparkle />, className: "right-[20%] bottom-[2%] w-4", rot: 0, d: 900 },
];

export default function HeroDoodles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {PIECES.map((p, i) => (
        <div
          key={i}
          className={`absolute ${p.className} ${p.mobile ? "" : "hidden lg:block"}`}
        >
          <div className="rise" style={{ "--d": `${300 + i * 90}ms` }}>
            <div className="float-soft" style={{ "--rot": `${p.rot}deg`, "--d": `${p.d}ms` }}>
              {p.art}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
