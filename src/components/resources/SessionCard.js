// SessionCard — one way to book time, on /resources: a paper ticket with
// punched edges, a line of real holes and a stub in a second colour. It is
// small at first; on hover it pops up, shows its text and the stub tears off
// ("Session tickets" in globals.css). On touch screens it opens as it scrolls
// into the middle (site/ScrollHover.js).
//   icon   "call", "review" or "question" (src/data/resources.js)
//   meta   [large, small] words on the stub

import { Chevron } from "@/components/site/Action";
import { FOCUS } from "@/components/site/styles";
import { Art, Line } from "@/components/sketch/Pen";
import Sketch from "@/components/sketch/Sketch";

const INK = "var(--color-ink)";
const WHITE = "#fff";

// paper / stub   the two colours     on   writing on the stub
// tilt           how it lies         lines   drawing, in an 80 × 60 box
const LOOKS = {
  call: {
    paper: "var(--color-lilac)",
    stub: "var(--color-blue)",
    on: WHITE,
    tilt: "-1.8deg",
    lines: ["M8 12C23 10 38 10 52 12c2 12 2 24 0 36-15 2-30 2-44 0-2-12-2-24 0-36z", "M53 27l18-11c1 9 1 19 0 28L53 33"],
  },
  review: {
    paper: "var(--color-sun)",
    stub: "var(--color-orange)",
    on: INK,
    tilt: "1.2deg",
    lines: ["M30 40L60 8l9 8-31 32-11 4z", "M53 15l9 9", "M6 52c5-9 9-9 10-2s5 6 9-1"],
  },
  question: {
    paper: "var(--color-lime)",
    stub: "var(--color-green)",
    on: INK,
    tilt: "-0.8deg",
    lines: ["M12 7c19-2 38-2 56 0 3 12 3 24 0 35-11 1-22 2-32 1L23 54l1-12-12-1C9 30 9 18 12 7z", "M33 19c2-8 15-7 14 1 0 5-7 5-7 10", "M40 35.6v.4"],
  },
};

export default function SessionCard({ session: s }) {
  const { paper, stub, on, tilt, lines } = LOOKS[s.icon];
  const [large, small] = s.meta;
  return (
    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`ticket flex h-full flex-col text-left text-ink ${FOCUS}`} style={{ "--tilt": tilt }}>
      <span className="ticket-main flex grow flex-col px-5 pt-6 pb-5 tablet:px-4 tablet:pt-5 tablet:pb-4" style={{ background: paper }}>
        <span className="flex items-start justify-between">
          <Sketch boil={false} className="-ml-0.5 w-11 tablet:w-9">
            <Art box="0 0 80 60">
              <g strokeWidth="3.4">
                {lines.map((d, n) => (
                  <Line key={d} i={n * 3} d={d} />
                ))}
              </g>
            </Art>
          </Sketch>
          <Chevron className="mt-0.5 size-[18px] tablet:size-[15px]" />
        </span>
        <span className="ticket-title mt-4 font-display text-h4 leading-[1.25] font-bold tracking-[-0.025em] text-balance">{s.title}</span>
        <span className="ticket-text grid">
          <span className="min-h-0 overflow-hidden text-detail leading-[1.5] text-pretty">
            <span className="block pt-2">{s.text}</span>
          </span>
        </span>
      </span>
      <span className="ticket-stub flex items-center justify-between gap-3 px-5 pt-4 pb-5 tablet:px-4 tablet:pt-3.5 tablet:pb-4" style={{ background: stub, color: on }}>
        <span>
          <span className="block text-h4 leading-none font-bold tracking-[-0.025em]">{large}</span>{" "}
          <span className="mt-0.5 block text-detail leading-none">{small}</span>
        </span>
        <Barcode />
      </span>
    </a>
  );
}

// Widths of bar, gap, bar, gap… Only a drawing, it holds no data.
const BARS = [2, 1, 1, 2, 3, 1, 1, 1, 2, 2, 1, 1, 3, 2, 1, 1, 2, 1, 1, 3, 2, 1, 1, 1, 3, 1, 2, 2, 1, 1, 2];

function Barcode() {
  const path = BARS.reduce(({ x, d }, w, n) => ({ x: x + w, d: n % 2 ? d : `${d}M${x} 0h${w}v24h-${w}z` }), { x: 0, d: "" });
  return (
    <span aria-hidden="true" className="shrink-0 rounded-[4px] bg-white px-2 py-1.5">
      <svg viewBox={`0 0 ${path.x} 24`} preserveAspectRatio="none" className="block h-[22px] w-[54px] fill-ink">
        <path d={path.d} />
      </svg>
    </span>
  );
}
