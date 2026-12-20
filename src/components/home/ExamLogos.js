// The official UCEED and CEED wordmarks for the coming exam, redrawn as
// vector strokes so they stay sharp and can draw themselves (place them
// inside <Sketch boil={false}>, which starts the drawing).
// They only name the examinations; the marks belong to their organisers.
// New exam year: redraw the numbers here.
// `logo-nudge` marks the last two digits: they give a small hop when the logo
// is inside a button that gets selected ("Exam logos" in globals.css).

import { useId } from "react";
import { Line } from "@/components/sketch/Pen";

const PURPLE = "#782a90";
const BLACK = "#231f20";
const RED = "#e01a22";
const BLUE = "#0066b3";

/** UCEED 27, standing on its own reflection. */
export function UceedLogo({ className }) {
  const id = useId();
  return (
    <svg viewBox="36 34 1430 390" className={`block overflow-visible ${className}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.34" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="352" width="1500" height="74">
          <rect x="0" y="352" width="1500" height="74" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <UceedStrokes />
      <g mask={`url(#${id}-mask)`}>
        <g transform="translate(0 712) scale(1 -1)">
          <UceedStrokes />
        </g>
      </g>
    </svg>
  );
}

function UceedStrokes() {
  return (
    <>
      <g stroke={PURPLE} strokeWidth="49">
        <Line i={0} t={800} d="M63 63V262C63 308 95 333 129 333S196 308 196 262V63" />
        <Line i={2} t={800} d="M419 129C419 88 390 63 352 63 315 63 286 90 286 132V258C286 304 315 333 352 333 390 333 419 306 419 266" />
        <Line i={4} t={800} d="M628 120C628 84 602 63 564 63 525 63 495 92 495 136V254C495 304 525 333 564 333 602 333 628 310 628 273" />
        <Line i={8} t={300} strokeWidth="44" d="M520 192H592" />
        <Line i={6} t={800} d="M845 120C845 84 819 63 781 63 742 63 712 92 712 136V254C712 304 742 333 781 333 819 333 845 310 845 273" />
        <Line i={10} t={300} strokeWidth="44" d="M737 192H809" />
        <Line i={8} t={900} d="M928 67H992C1034 67 1060 94 1060 136V260C1060 306 1032 328 985 328H928Z" />
      </g>
      <g stroke={BLACK} strokeWidth="50">
        <g className="logo-nudge">
          <Line i={10} t={700} d="M1160 111C1160 84 1184 67 1214 67 1246 67 1268 88 1268 114 1268 130 1262 143 1255 157L1162 326H1268" />
        </g>
        <g className="logo-nudge">
          <Line i={12} t={700} d="M1329 66H1435L1340 244C1332 260 1329 272 1329 284 1329 309 1352 326 1381 326 1412 326 1437 306 1437 280" />
        </g>
      </g>
    </>
  );
}

const C = "M327 475C300 464 270 457 237 457 130 457 42 545 42 653S130 849 237 849C270 849 300 841 327 829V716C305 740 275 755 243 755 187 755 144 710 144 653S187 550 243 550C275 550 305 564 327 591Z";
const E = "M384 467H596V549H481V611H589V693H481V757H596V838H384Z";
const D = "M914 467H1060C1160 467 1240 560 1240 653S1160 838 1060 838H914ZM1011 549V757H1036C1095 757 1139 715 1139 653S1095 549 1036 549Z";
const TWO = "M103 1007C108 950 143 914 195 914 248 914 287 950 287 1003 287 1040 262 1072 235 1106L121 1240H314";

/** CEED over 2027, its peak drawn last. */
export function CeedLogo({ className }) {
  return (
    <svg viewBox="36 452 1306 866" className={`block ${className}`} fill="none" strokeMiterlimit="8">
      <g fill={BLACK}>
        {[{ d: C }, { d: E }, { d: E, x: 268 }, { d: D }].map(({ d, x = 0 }, i) => (
          <path key={i} d={d} fillRule="evenodd" transform={`translate(${x} 0)`} className="pen-tint" style={{ "--i": i * 1.6 }} />
        ))}
      </g>
      <g stroke={RED} strokeWidth="54">
        <Line i={5} t={700} d={TWO} />
        <Line i={7} t={700} d="M490 914C548 914 593 988 593 1080S548 1246 490 1246 387 1172 387 1080 432 914 490 914Z" />
        <g className="logo-nudge">
          <g transform="translate(570 0)">
            <Line i={9} t={700} d={TWO} />
          </g>
        </g>
      </g>
      <g className="logo-nudge">
        <Line i={11} t={600} stroke={RED} strokeWidth="54" d="M914 922H1142L934.5 1264.5" />
        <Line i={15} t={700} stroke={BLUE} strokeWidth="53" d="M997.5 1299.5L1207 956 1312 1161" />
      </g>
    </svg>
  );
}
