// The drawings on top of the exam's pop-ups. Movement: "Exam pop-ups" in
// globals.css.

import { MascotFigure } from "@/components/mascot/Mascot";
import { wrench } from "@/components/mascot/props";

function Scene({ children }) {
  return (
    <svg viewBox="0 0 370 176" aria-hidden="true" className="block w-full overflow-visible" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** A ringing alarm clock, and the mascot who cannot look away. The clock
    runs with the exam: its red hand ticks once a second. */
export function WorriedByClock({ secondsLeft }) {
  const s = Math.ceil(secondsLeft);
  return (
    <Scene>
      <MascotFigure pose="worried" mouth="worried" x={28} y={9} scale={0.62} look={[4, 0]} />
      <g className="alarm">
        <path strokeWidth="6" d="M241 147l-9 24M297 147l9 24" />
        <g className="alarm-bells">
          <path fill="var(--color-orange)" d="M214 66a27 27 0 0 1 38-31zM324 66a27 27 0 0 0-38-31z" />
          <path strokeWidth="5" d="M269 44V32M260 30h18" />
        </g>
        <circle cx="269" cy="103" r="55" fill="var(--color-blue)" />
        <circle cx="269" cy="103" r="42" fill="#fff" />
        <g transform="translate(269 103)">
          <path strokeWidth="2.6" d="M0-35v6M35 0h-6M0 35v-6M-35 0h6" />
          <path strokeWidth="5" d="M0 0V-21" style={{ transform: `rotate(${-s / 10}deg)` }} />
          <path className="alarm-second" stroke="var(--color-orange)" d="M0 8V-28" style={{ transform: `rotate(${-s * 6}deg)` }} />
          <circle r="3.6" fill="var(--color-ink)" stroke="none" />
        </g>
      </g>
      <path className="alarm-noise" d="M204 40l-11-7M213 26l-7-11M334 40l11-7M325 26l7-11" />
    </Scene>
  );
}

/** A puzzled exam screen, and the mascot with a spanner. */
export function ReadyToFix() {
  return (
    <Scene>
      <MascotFigure pose="wave" move="idle" x={22} y={9} scale={0.62} look={[3.6, 0]} arms={{ r: { angles: [-30, -62, -62], hand: "grip", size: [17, 15], holds: wrench } }} />
      <path fill="var(--color-ink)" d="M258 138h28l5 30h-38zM236 172h72" strokeWidth="5" />
      <path fill="var(--color-blue)" d="M203 42h138q7 0 7 7v86q0 7-7 7H203q-7 0-7-7V49q0-7 7-7z" />
      <path fill="#fff" d="M207 53h130v78H207z" />
      <g className="fix-mark">
        <path strokeWidth="8" stroke="var(--color-orange)" d="M259 80a13 13 0 1 1 19 12c-5 3-6 5-6 9" />
        <path strokeWidth="9" stroke="var(--color-orange)" d="M272 115v.1" />
      </g>
      <path strokeWidth="2.4" d="M218 64h16M218 72h10M326 120h-16" />
    </Scene>
  );
}
