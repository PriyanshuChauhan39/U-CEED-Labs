// ─────────────────────────────────────────────────────────────
// StatusBadge — the coloured shape used in the question palette
// and in the legends. Each status has its own shape AND colour, so
// it's readable even for colour-blind students:
//   Not Visited          grey square
//   Not Attempted        red shape pointing down
//   Attempted            green shape pointing up
//   Marked for Review    purple circle
//   Attempted & Marked   purple circle with a small green tick dot
// ─────────────────────────────────────────────────────────────

import { STATUS } from "@/lib/questionStatus";

const SHAPES = {
  [STATUS.NOT_VISITED]:
    "rounded-[3px] border border-zinc-400 bg-gradient-to-b from-white to-zinc-200 text-zinc-800",
  [STATUS.NOT_ATTEMPTED]:
    "bg-gradient-to-b from-[#f2602b] to-[#d23a0f] text-white [clip-path:polygon(0_0,100%_0,100%_72%,50%_100%,0_72%)]",
  [STATUS.ATTEMPTED]:
    "bg-gradient-to-b from-[#7cc843] to-[#4f9f22] text-white [clip-path:polygon(50%_0,100%_28%,100%_100%,0_100%,0_28%)]",
  [STATUS.MARKED]: "rounded-full bg-gradient-to-b from-[#8462b8] to-[#5c3f91] text-white",
  [STATUS.ATTEMPTED_MARKED]:
    "rounded-full bg-gradient-to-b from-[#8462b8] to-[#5c3f91] text-white",
};

const SIZES = {
  // "@7xl:" = larger badges in full-screen mode on wide screens.
  sm: { box: "size-[22px] @7xl:size-[26px]", text: "text-[11px] @7xl:text-[13px]", dot: "size-2 @7xl:size-2.5" },
  md: { box: "size-[34px] @7xl:size-[42px]", text: "text-[14px] @7xl:text-[17px]", dot: "size-[11px] @7xl:size-[13px]" },
};

export default function StatusBadge({ status, label, size = "md" }) {
  const s = SIZES[size];
  return (
    <span className={`relative inline-block shrink-0 ${s.box}`}>
      <span
        className={`grid h-full w-full place-items-center font-bold ${s.text} ${SHAPES[status]}`}
      >
        {label}
      </span>
      {status === STATUS.ATTEMPTED_MARKED && (
        <span
          className={`absolute right-0 bottom-0 rounded-full border border-white bg-[#5cb531] ${s.dot}`}
        />
      )}
    </span>
  );
}
