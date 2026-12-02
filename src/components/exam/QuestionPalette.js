// Numbered buttons 1–5. Clicking one jumps straight to that question.
// The current question gets a blue underline bar.

import StatusBadge from "./StatusBadge";
import { STATUS_LEGEND } from "@/lib/questionStatus";

const labelFor = (status) => STATUS_LEGEND.find((x) => x.status === status).label;

export default function QuestionPalette({ statuses, currentIndex, onSelect }) {
  return (
    <ol className="flex flex-wrap gap-2 @7xl:gap-3">
      {statuses.map((status, i) => {
        const current = i === currentIndex;
        return (
          <li key={i}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Question ${i + 1}: ${labelFor(status)}${current ? " (current)" : ""}`}
              aria-current={current ? "true" : undefined}
              className="flex flex-col items-center gap-1 rounded-sm hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#2b7cc1]"
            >
              <StatusBadge status={status} label={i + 1} />
              <span
                className={`h-[3px] w-6 rounded-full ${current ? "bg-[#2b7cc1]" : "bg-transparent"}`}
              />
            </button>
          </li>
        );
      })}
    </ol>
  );
}
