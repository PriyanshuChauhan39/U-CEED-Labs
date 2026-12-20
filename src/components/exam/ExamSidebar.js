// Right-hand panel: candidate, status legend, question palette, Submit.

import CandidateAvatar from "@/components/ui/CandidateAvatar";
import Button from "@/components/ui/Button";
import StatusLegend from "./StatusLegend";
import QuestionPalette from "./QuestionPalette";
import { EXAM } from "@/data/exam";
import { countStatuses } from "@/lib/questionStatus";

export default function ExamSidebar({
  candidateName,
  paperLabel,
  statuses,
  currentIndex,
  onSelect,
  onSubmit,
}) {
  return (
    // "@7xl:" = wider sidebar and larger text in full-screen mode on wide screens.
    <aside className="flex shrink-0 flex-col border-t border-zinc-300 bg-[#e4f2fb] @3xl:w-[236px] @3xl:border-t-0 @3xl:border-l @7xl:w-[300px]">
      <div className="flex items-center gap-2.5 border-b border-zinc-300 bg-white p-2 @max-3xl:px-5 @7xl:gap-3 @7xl:p-3">
        <CandidateAvatar size={50} />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-bold text-zinc-900 @7xl:text-[17px]">{candidateName}</p>
          <p className="text-[11px] text-zinc-600 @7xl:text-[13px]">{paperLabel}</p>
        </div>
      </div>

      <div className="border-b border-zinc-300 bg-white p-2.5 @max-3xl:px-5 @7xl:p-3.5">
        <StatusLegend counts={countStatuses(statuses)} />
      </div>

      <p className="bg-[#2b86c5] px-3 py-1.5 text-[13px] font-bold text-white @max-3xl:px-5 @7xl:px-4 @7xl:py-2 @7xl:text-[15px]">
        {EXAM.sectionLabel}
      </p>
      <div className="flex-1 px-3 py-2 @max-3xl:px-5 @7xl:px-4 @7xl:py-3">
        <p className="mb-2 text-[12px] font-bold text-zinc-800 @7xl:mb-3 @7xl:text-[14px]">Choose a Question</p>
        <QuestionPalette statuses={statuses} currentIndex={currentIndex} onSelect={onSelect} />
      </div>

      <div className="hidden border-t border-zinc-300 p-2.5 @3xl:block @7xl:p-3.5">
        <Button className="w-full" onClick={onSubmit}>
          Submit Test
        </Button>
      </div>
    </aside>
  );
}
