// The official CEED and UCEED logos of past years, in two halves:
//   <LogoMark>  the symbol (2024 and 2026 UCEED: the word itself)
//   <LogoWord>  the name and year beside it
// Size them with `className`. The marks belong to the exams' organisers and
// only name the papers.

import { useId } from "react";
import { CEED_LOGOS } from "./ceedLogoPaths";
import { UCEED_LOGOS } from "./uceedLogoPaths";

const LOGOS = { CEED: CEED_LOGOS, UCEED: UCEED_LOGOS };
export const hasLogo = (exam, year) => year in LOGOS[exam];

const shapes = (list, id) => list.map(([fill, d]) => <path key={fill} fill={fill.replace("ceed-2024", `${id}-g`)} fillRule="evenodd" d={d} />);

/** lettered: the CEED 2022 badge carries its lettering inside the symbol. */
export function LogoMark({ exam, year, lettered = false, className = "" }) {
  const id = useId(); // gradients need a page-wide unique name
  const logo = LOGOS[exam][year];
  const isCeed = exam === "CEED";

  return (
    <svg aria-hidden="true" viewBox={logo.mark} className={`block ${className}`}>
      {isCeed && year === 2024 && (
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="120" y1="140" x2="440" y2="430">
          <stop stopColor="#812d7c" />
          <stop offset="1" stopColor="#4a88ca" />
        </linearGradient>
      )}
      {isCeed && year === 2023 && <Rainbow />}
      {isCeed && year === 2022 && <Waves id={id} />}
      {shapes(logo.m, id)}
      {lettered && (
        <g stroke="#00a89c" strokeWidth="12" strokeLinejoin="round" paintOrder="stroke">
          {shapes(logo.w, id)}
        </g>
      )}
    </svg>
  );
}

export function LogoWord({ exam, year, className = "" }) {
  const logo = LOGOS[exam][year];
  return (
    <svg aria-hidden="true" viewBox={logo.word} className={`block ${className}`}>
      {shapes(logo.w)}
    </svg>
  );
}

// 2023: three nested bands that form a C.
function Rainbow() {
  const band = (r) => `M73 ${45.6 - r}H45.6a${r} ${r} 0 0 0 0 ${2 * r}H73`;
  return (
    <g fill="none" strokeWidth="8.9">
      <path stroke="#b8da74" d={band(38)} />
      <path stroke="#dce99f" d={band(26.9)} />
      <path stroke="#eeea7a" d={band(15.4)} />
    </g>
  );
}

// 2022: a family of waves across a teal disc. Each line is a step between
// the first and the last curve.
const FIRST = [212, 10, 200, 78, 108, 84, 30, 130];
const LAST = [246, 290, 190, 262, 62, 300, 44, 392];
const STEPS = 20;
const round = (n) => Math.round(n * 10) / 10;

function Waves({ id }) {
  const between = (from, to, t) => from.map((v, i) => round(v + (to[i] - v) * t));
  return (
    <>
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx="260" cy="260" r="249" />
        </clipPath>
        <linearGradient id={`${id}-t`} x1="0.2" y1="0.2" x2="0.85" y2="0.85">
          <stop offset="0.4" stopColor="#00a89c" />
          <stop offset="1" stopColor="#039488" />
        </linearGradient>
        <linearGradient id={`${id}-f`} x1="0" x2="1">
          <stop stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="260" cy="260" r="249" fill="#00a89c" />
      <circle cx="248" cy="248" r="241" fill={`url(#${id}-t)`} clipPath={`url(#${id}-c)`} />
      <g clipPath={`url(#${id}-c)`} fill="none" strokeWidth="3.6">
        <g stroke="#fff" strokeOpacity="0.72">
          {Array.from({ length: STEPS + 1 }, (_, i) => {
            const [ax, ay, bx, by, cx, cy, dx, dy] = between(FIRST, LAST, i / STEPS);
            return <path key={i} d={`M${ax} ${ay}C${bx} ${by} ${cx} ${cy} ${dx} ${dy}`} />;
          })}
        </g>
        <g stroke={`url(#${id}-f)`}>
          {Array.from({ length: 9 }, (_, i) => {
            const [ax, ay, bx, by, dx, dy] = between([213, 18, 226, -10, 262, -40], [247, 146, 250, 96, 330, 52], i / 8);
            return <path key={i} d={`M${ax} ${ay}Q${bx} ${by} ${dx} ${dy}`} />;
          })}
        </g>
      </g>
    </>
  );
}
