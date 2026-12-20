"use client";

// The library shelf: every video, book and article in one grid, with
// buttons that filter it by category.

import { useState } from "react";
import Mascot from "@/components/mascot/Mascot";
import { FOCUS } from "@/components/site/styles";
import ResourceCard from "./ResourceCard";

export default function ResourceGrid({ shelves }) {
  const [active, setActive] = useState("all");
  const filters = [{ id: "all", heading: "Everything" }, ...shelves];
  const shown = shelves.filter((s) => active === "all" || s.id === active).flatMap((s) => s.items);

  return (
    <>
      <div role="group" aria-label="Filter resources" className="flex flex-wrap justify-center gap-2 phone:gap-1.5">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className={`h-cta-xs rounded-full border px-4 text-detail phone:px-3.5 font-bold transition-colors duration-300 ${FOCUS} ${
              active === f.id ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"
            }`}
          >
            <span className="label">{f.heading}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} resources
      </p>
      {/* key: the cards rise in again after each filter change */}
      <ul key={active} className="mt-14 flex flex-wrap justify-center gap-4 tablet:mt-10 tablet:gap-3 phone:mt-7">
        {shown.map((r, i) => (
          <li key={r.href} className="rise relative w-[calc((100%-48px)/4)] tablet:w-[calc((100%-24px)/3)] lg:tablet:w-[calc((100%-36px)/4)] phone:w-[calc((100%-12px)/2)]" style={{ "--d": `${Math.min(i, 8) * 40}ms` }}>
            {/* Chilka stands on the first card */}
            {i === 0 && <Mascot shadow={false} pose="wave" className="pointer-events-none absolute bottom-[calc(100%-5px)] -left-2 w-[96px] tablet:hidden" />}
            <ResourceCard resource={r} />
          </li>
        ))}
      </ul>
    </>
  );
}
