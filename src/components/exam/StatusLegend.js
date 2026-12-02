// The legend explaining what each palette shape means.
// variant "compact" = sidebar (shows live counts)
// variant "full"    = instructions page (shows descriptions)

import StatusBadge from "./StatusBadge";
import { STATUS, STATUS_LEGEND } from "@/lib/questionStatus";

export default function StatusLegend({ variant = "compact", counts }) {
  if (variant === "full") {
    return (
      <ul className="space-y-2.5">
        {STATUS_LEGEND.map((item, i) => (
          <li key={item.status} className="flex items-center gap-3">
            <StatusBadge status={item.status} label={i + 1} size="sm" />
            <span>
              <b>{item.label}</b> — {item.description}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-[11px] leading-tight text-zinc-800 @7xl:gap-y-2.5 @7xl:text-[13px]">
      {STATUS_LEGEND.map((item) => (
        <li
          key={item.status}
          className={`flex items-center gap-1.5 ${
            item.status === STATUS.ATTEMPTED_MARKED ? "col-span-2" : ""
          }`}
        >
          <StatusBadge status={item.status} label={counts[item.status]} size="sm" />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
