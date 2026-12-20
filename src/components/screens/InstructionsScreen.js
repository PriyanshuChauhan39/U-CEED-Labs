// Screen 2 — General Instructions.
// Shown before the exam, and again during the
// exam from the "Instructions" button (the timer keeps running).
// Before the exam, the student must tick the declaration before
// "I am ready to begin" starts the timer.

import { useState } from "react";
import Button from "@/components/ui/Button";
import PortalBand from "@/components/ui/PortalBand";
import StatusLegend from "@/components/exam/StatusLegend";
import { formatClock } from "@/lib/formatTime";

export default function InstructionsScreen({
  questionCount,
  durationMinutes,
  duringExam = false,
  secondsLeft,
  onBack,
  onNext,
}) {
  const rules = [
    `The examination contains ${questionCount} subjective Part B questions.`,
    `Total examination duration is ${durationMinutes} minutes.`,
    "The timer starts only when you enter the examination screen. When it reaches zero, the examination is submitted automatically.",
    "Solve every question on physical drawing paper. Nothing needs to be drawn or typed on the screen.",
    "Read each question carefully before you begin.",
    `You can move freely between all ${questionCount} questions using the question palette, Previous, or Next.`,
    "After attempting a question on paper, click Save & Next. The question is saved as Attempted and the next question opens.",
    "Click Mark for Review & Next to revisit a question later. If the question was already saved as Attempted, it becomes Attempted & Marked for Review.",
    "Click Clear Response to change a question back to Not Attempted.",
    "Clicking a number in the question palette or Previous only moves between questions; it does not change any status.",
    "Stay until you submit. Going to the home page, refreshing or closing this page ends the examination and erases everything, including your sign-in!",
    "If something is not working, click Help to report it through our Google Form. The form opens in a new tab and the timer keeps running.",
    "Click Submit Test when you have finished.",
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <PortalBand
        title="Instructions"
        right={
          duringExam && (
            <p className="text-[13px] font-bold text-zinc-700">
              Time Left : <span className="tabular-nums">{formatClock(secondsLeft)}</span>
            </p>
          )
        }
      />

      <div className="cbt-serif min-h-0 flex-1 overflow-y-auto px-6 py-4 text-[14px] leading-relaxed text-black @max-3xl:text-[13px]">
        <p className="text-center text-[16px] @max-3xl:text-[15px]">Please read the instructions carefully</p>

        <h2 className="mt-3 font-bold underline">General Instructions:</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-10 @max-3xl:pl-6">
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>

        <h2 className="mt-4 font-bold underline">Question Status:</h2>
        <p className="mt-1">
          The question palette on the right of the examination screen shows the status of
          each question:
        </p>
        <div className="mt-3 pl-10 @max-3xl:pl-6">
          <StatusLegend variant="full" />
        </div>
      </div>

      {duringExam ? (
        <div className="flex shrink-0 justify-end border-t border-zinc-300 px-4 py-2.5">
          <Button onClick={onBack}>Back to Examination</Button>
        </div>
      ) : (
        <ReadyToBegin onBack={onBack} onNext={onNext} />
      )}
    </div>
  );
}

// Declaration + "I am ready to begin". The button only works once the box is ticked.
function ReadyToBegin({ onBack, onNext }) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="shrink-0 border-t border-zinc-300">
      <label className="flex cursor-pointer items-start gap-2.5 px-4 pt-2.5 text-[12px] @max-3xl:px-6 leading-snug text-zinc-800">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 size-4 shrink-0 accent-[#2b7cc1]"
        />
        I have read and understood the instructions. I have my drawing sheets, pencils
        and eraser ready, and I will attempt this practice examination on my own,
        without a mobile phone or any outside help, until the timer ends or I submit.
      </label>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2.5 @max-3xl:px-6">
        <Button variant="outline" className="justify-self-start font-bold" onClick={onBack}>
          ‹ Previous
        </Button>
        <Button
          className="px-6"
          disabled={!agreed}
          title={agreed ? undefined : "Tick the declaration first"}
          onClick={onNext}
        >
          I am ready to begin
        </Button>
        <span />
      </div>
    </div>
  );
}
