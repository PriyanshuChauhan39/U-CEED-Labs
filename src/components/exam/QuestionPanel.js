// The main question area: section tab + timer, question type + marks,
// and the question content (scrolls if long).

import QuestionContent from "./QuestionContent";
import SectionTab from "./SectionTab";
import { formatClock } from "@/lib/formatTime";

export default function QuestionPanel({ question, statuses, secondsLeft }) {
  const lowTime = secondsLeft <= 5 * 60;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Section tab + time left */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-300 bg-[#f1f1f1] px-3 py-1.5 @max-3xl:px-4 @7xl:px-5 @7xl:py-2">
        <SectionTab statuses={statuses} />
        <p className="text-[13px] font-bold text-zinc-800 @7xl:text-[16px]" role="timer" aria-label="Time left">
          Time Left :{" "}
          <span className={`tabular-nums ${lowTime ? "text-red-600" : ""}`}>
            {formatClock(secondsLeft)}
          </span>
        </p>
      </div>

      {/* Question type + marks */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-zinc-300 px-3 py-1.5 text-[12px] @max-3xl:px-5 @7xl:px-5 @7xl:py-2.5 @7xl:text-[14px]">
        <p className="font-bold text-zinc-900">
          Question Type: {question.type}
        </p>
        <p className="whitespace-nowrap text-zinc-700">
          Marks for correct answer:{" "}
          <b className="text-[#2e9b2e]">{question.marks}</b>
          <span className="mx-2 text-zinc-400">|</span>
          Negative Marks: <b className="text-[#b3261e]">{question.negativeMarks}</b>
        </p>
      </div>

      {/* Question content — scrolls on its own if long */}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 @max-3xl:px-5 @7xl:px-7 @7xl:py-5">
        <QuestionContent blocks={question.content} />
      </div>
    </div>
  );
}
