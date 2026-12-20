// The dark strip across the very top of the exam screen.
// ("@7xl:" classes = larger sizes in full-screen mode on wide screens.)

import InfoIcon from "@/components/ui/InfoIcon";
import { EXAM } from "@/data/exam";

export default function ExamTopBar({
  examName,
  onOpenInstructions,
  isFullScreen,
  onToggleFullScreen,
}) {
  return (
    <header className="flex h-9 shrink-0 items-center justify-between bg-[#353535] px-3 text-white @7xl:h-12 @7xl:px-5">
      <div className="flex items-center gap-2 whitespace-nowrap @max-lg:min-w-0 @max-lg:gap-1.5 @7xl:gap-3">
        <span className="text-[14px] font-bold text-[#f5d742] @max-lg:text-[13px] @7xl:text-[17px]">U/CEED Labs</span>
        <span className="text-white/40">|</span>
        <span className="text-[12px] text-white/90 @max-lg:truncate @max-lg:text-[11px] @7xl:text-[14px]">
          {examName} {EXAM.title}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onOpenInstructions}
          className="flex items-center gap-1.5 rounded-sm px-1.5 py-1 text-[12px] font-bold @max-lg:text-[11px] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white @7xl:text-[14px]"
        >
          <InfoIcon /> Instructions
        </button>
        <span className="mx-1 h-4 w-px bg-white/25" aria-hidden="true" />
        <button
          type="button"
          onClick={onToggleFullScreen}
          aria-label={isFullScreen ? "Exit full screen" : "Full screen"}
          title={isFullScreen ? "Exit full screen" : "Full screen"}
          className="grid size-7 place-items-center rounded-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white @7xl:size-9"
        >
          {isFullScreen ? <CollapseIcon /> : <ExpandIcon />}
        </button>
      </div>
    </header>
  );
}

// Four corners pointing outward.
function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
    </svg>
  );
}

// Four corners pointing inward.
function CollapseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" />
    </svg>
  );
}
