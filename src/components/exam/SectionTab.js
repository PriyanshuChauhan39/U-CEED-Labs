// The selected "PART B" tab above the question, styled like an exam
// portal tab: solid blue, white uppercase label, an "i" icon and a small
// pointer underneath showing it is selected.
//
// Hovering (or keyboard-focusing) the "i" opens a small panel with the
// live count of questions in each status.

import InfoIcon from "@/components/ui/InfoIcon";
import StatusBadge from "./StatusBadge";
import { EXAM } from "@/data/exam";
import { STATUS_LEGEND, countStatuses } from "@/lib/questionStatus";

export default function SectionTab({ statuses }) {
  const counts = countStatuses(statuses);

  return (
    <div className="group relative">
      {/* The tab itself */}
      <div className="relative flex items-center gap-2 rounded-[3px] bg-[#2b7cc1] py-1 pr-1.5 pl-3 text-[12px] font-bold tracking-wide text-white uppercase @7xl:gap-2.5 @7xl:py-1.5 @7xl:pr-2 @7xl:pl-4 @7xl:text-[14px]">
        {EXAM.sectionLabel}
        <button
          type="button"
          aria-label={`${EXAM.sectionLabel} question summary`}
          className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
        >
          <InfoIcon light />
        </button>
        {/* Pointer under the selected tab */}
        <span
          aria-hidden="true"
          className="absolute top-full left-1/2 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-[#2b7cc1]"
        />
      </div>

      {/* Summary panel — shown on hover / focus */}
      <div
        role="tooltip"
        className="invisible absolute top-full left-0 z-20 mt-2 w-60 border border-[#b9d8ee] bg-[#e4f2fb] p-3 shadow-md group-focus-within:visible group-hover:visible @7xl:w-72"
      >
        <p className="mb-2.5 text-[13px] font-bold text-zinc-900 uppercase @7xl:text-[15px]">
          {EXAM.sectionLabel}
        </p>
        <ul className="space-y-2">
          {STATUS_LEGEND.map((item) => (
            <li
              key={item.status}
              className="flex items-center gap-3 text-[12px] text-zinc-800 @7xl:text-[14px]"
            >
              <StatusBadge status={item.status} label={counts[item.status]} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
