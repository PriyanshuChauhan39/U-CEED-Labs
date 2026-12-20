// PaperCard — one past paper: a bright frame around a cover that carries
// that year's logo, with the exam and year below. On hover the card moves in
// its own way (MOVES), two pencils pop up behind it and two buttons appear
// at its foot (see "Paper cards" in globals.css). On touch screens the
// buttons are always there.
//   paper / answerKey   links from src/data/papers.js; "" hides the button

import Action from "@/components/site/Action";
import { LogoMark, LogoWord, hasLogo } from "./PaperLogo";
import { H3 } from "@/components/site/styles";

// One look per paper, in the colours of its logo.
//   frame   the card           ink    the writing on it
//   cover   behind the logo    size   widths of the logo's [symbol, name]
const DARK = "#0a0a0a";
const LIGHT = "#ffffff";
export const LOOKS = {
  UCEED: {
    2022: { frame: "#077a85", ink: LIGHT, cover: "#f8f1df", size: ["w-[42%]", "w-[66%]"] },
    2023: { frame: "#264e77", ink: LIGHT, cover: "#dbe8f3", size: ["w-[42%]", "w-[50%]"] },
    2024: { frame: "#a64152", ink: LIGHT, cover: "#fde9ef", size: ["w-[74%]", "w-[46%]"] },
    2025: { frame: "#f4ae22", ink: DARK, cover: "#fff0d6", size: ["w-[60%]", "w-[50%]"] },
    2026: { frame: "#0a3a2e", ink: LIGHT, cover: "#009b8a", size: ["w-[74%]", "w-[46%]"] },
  },
  CEED: {
    2022: { frame: "#00a89c", ink: DARK, cover: "#d9f3ef", size: ["w-[68%]"] },
    2023: { frame: "#b8da74", ink: DARK, cover: "#f9fbe6", size: ["w-[38%]", "w-[46%]"] },
    2024: { frame: "#6d3a86", ink: LIGHT, cover: "#fbe6f1", size: ["w-[44%]", "w-[44%]"] },
    2025: { frame: "#1919f8", ink: LIGHT, cover: "#ffe1ee", size: ["w-[46%]", "w-[44%]"] },
    2026: { frame: "#186aa0", ink: LIGHT, cover: "#dcf4fc", size: ["w-[44%]", "w-[44%]"] },
  },
};
const PLAIN = { frame: DARK, ink: LIGHT, cover: "var(--color-lime)", size: ["w-[44%]", "w-[44%]"] };

// How each card moves on hover, taken in turn along a row. `flip` mirrors
// a move left to right, so the two exams never repeat one another.
//   turn     degrees it leans       lift   pixels it moves (minus = up)
//   pivot    corner it leans from: -50 left, 0 middle, 50 right
//   pencils  [place from the middle in %, height in px, lean in degrees]
//   sway     rocks once before it settles
const MOVES = [
  { turn: -2.5, pencils: [[-14, 42, -20], [2, 56, 9]] },
  { turn: 0, lift: -7, pencils: [[-9, 52, -22], [9, 52, 22]] },
  { turn: 2.5, pivot: -50, pencils: [[18, 58, 5], [30, 38, 20]] },
  { turn: -1, sway: true, pencils: [[-32, 46, -10], [32, 46, 10]] },
  { turn: -3, pivot: 50, lift: -3, pencils: [[-30, 34, -14], [-18, 60, -4]] },
];

export default function PaperCard({ exam, year, paper, answerKey, index = 0, flip = false }) {
  const move = MOVES[index % MOVES.length];
  const side = flip ? -1 : 1;
  const look = LOOKS[exam]?.[year] ?? PLAIN;
  const [mark, word] = look.size;
  return (
    <div
      data-hover=""
      className={`paper-card relative isolate ${move.sway ? "paper-sway" : ""}`}
      style={{ "--turn": `${move.turn * side}deg`, "--lift": `${move.lift ?? 0}px`, transformOrigin: `${50 + (move.pivot ?? 0) * side}% 100%` }}
    >
      {move.pencils.map(([x, height, lean]) => (
        <Pencil key={x} colour={look.frame} style={{ left: `calc(${50 + x * side}% - 10px * var(--art))`, top: `calc(${-height}px * var(--art))`, "--lean": `${lean * side}deg` }} />
      ))}

      <div className="rounded-[18px] p-2 pb-8 tablet:rounded-[15px] tablet:p-1.5 tablet:pb-7" style={{ background: look.frame, color: look.ink }}>
        <div className="flex aspect-[1/1.06] flex-col items-center justify-center gap-3 rounded-[11px] tablet:gap-2 tablet:rounded-[10px] text-ink" style={{ background: look.cover }}>
          {hasLogo(exam, year) ? (
            <>
              <LogoMark exam={exam} year={year} lettered={!word} className={mark} />
              {word && <LogoWord exam={exam} year={year} className={word} />}
            </>
          ) : (
            <span className="text-[24px] font-bold tracking-[-0.03em]">{year}</span>
          )}
        </div>
        <h3 className={`${H3} mt-4 text-center tablet:mt-3 font-bold whitespace-nowrap`}>
          {exam} <span className="font-medium">{year}</span>
        </h3>
      </div>

      <div className="paper-actions absolute inset-x-0 -bottom-[calc(var(--spacing-cta-xs)/2)] flex justify-center gap-1.5 tablet:gap-1">
        {paper && (
          <Action href={paper} size="compact" className="ring-2 ring-paper" aria-label={`Download: ${exam} ${year} question paper (PDF on the official website)`}>
            Download
          </Action>
        )}
        {answerKey && (
          <Action href={answerKey} size="compact" tone="light" className="border border-ink/25" aria-label={`Answer key: ${exam} ${year} (PDF on the official website)`}>
            Answer key
          </Action>
        )}
      </div>
    </div>
  );
}

function Pencil({ colour, style }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 110" className="paper-pencil art-20 absolute -z-10" style={style}>
      <path fill={colour} d="M0 34 13 0 26 34V110H0Z" />
      <path fill="#ffe9c9" d="M0 34 13 0 26 34 19.5 30 13 35 6.5 30Z" />
      <path fill="#0a0a0a" d="M8.6 11.5 13 0 17.4 11.5Z" />
      <path fill="#fff" fillOpacity=".28" d="M9 33 13 35 17 33V110H9Z" />
    </svg>
  );
}
