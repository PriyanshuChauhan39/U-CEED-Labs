// The things on an exam desk that hold the two papers on the homepage:
//   <Clipboard>  UCEED: a board with a metal clip
//   <Notepad>    CEED: a spiral pad with more pages underneath
//   <Undecided>  the mascot between them
// All flat and drawn in code. Movement: "Exam papers" in globals.css.

import Mascot from "@/components/mascot/Mascot";
import { pen, pencil } from "@/components/mascot/props";

const INK = "var(--color-ink)";

export function Clipboard({ children }) {
  return (
    <div className="exam-pad relative isolate flex grow flex-col rounded-[22px] bg-blue p-5 pt-12 tablet:p-3.5 tablet:pt-9 phone:rounded-[18px] phone:p-3 phone:pt-8">
      <div aria-hidden="true" className="exam-under absolute inset-x-5 top-12 bottom-5 -z-10 rounded-[6px] bg-lilac tablet:inset-x-3.5 tablet:top-9 tablet:bottom-3.5 phone:inset-x-3 phone:top-8 phone:bottom-3" style={{ "--lean": "1.6deg" }} />
      <div className="relative isolate flex grow flex-col overflow-hidden rounded-[6px] bg-white pt-12 tablet:pt-9 phone:pt-8">{children}</div>
      <svg aria-hidden="true" viewBox="0 0 190 104" className="absolute -top-8 left-1/2 w-[184px] -translate-x-1/2 tablet:-top-6 tablet:w-[138px] phone:-top-5 phone:w-[120px]">
        <path fill={INK} fillRule="evenodd" d="M28 76C58 70 64 52 69 30a26.6 26.6 0 0 1 52 0c5 22 11 40 41 46ZM95 18a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z" />
        <rect y="72" width="190" height="30" rx="7" fill={INK} />
        <path d="M9 81h172" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
      </svg>
    </div>
  );
}

export function Notepad({ children }) {
  return (
    <div className="exam-pad relative isolate flex grow flex-col rounded-[22px] bg-orange p-5 tablet:p-3.5 tablet:pt-4 phone:rounded-[18px] phone:p-3">
      <div aria-hidden="true" className="exam-under absolute inset-x-5 top-5 bottom-5 -z-10 rounded-[6px] bg-sun tablet:inset-x-3.5 tablet:top-4 tablet:bottom-3.5 phone:inset-x-3 phone:top-3 phone:bottom-3" style={{ "--lean": "-1.6deg" }} />
      <div className="relative isolate flex grow flex-col overflow-hidden rounded-[6px] bg-[#fffaeb] pt-[76px] tablet:pt-[56px] phone:pt-[49px]">{children}</div>
      <div aria-hidden="true" className="exam-rings absolute inset-x-10 -top-3.5 h-[62px] tablet:inset-x-7 tablet:-top-3 tablet:h-[48px] phone:h-[42px]" />
    </div>
  );
}

/** The mascot with a pencil in one hand and a pen in the other, unsure
    which paper to take. It leans towards the one the mouse is on. */
export function Undecided({ className }) {
  return (
    <div className={`exam-mascot pointer-events-none absolute ${className}`}>
      <Mascot
        shadow={false}
        arms={{
          l: { angles: [196, 246, 284], hand: "grip", flip: true, size: [17, 15], holds: pencil },
          r: { angles: [-16, -66, -104], hand: "grip", size: [17, 15], holds: pen },
        }}
        pose="undecided"
      />
    </div>
  );
}
