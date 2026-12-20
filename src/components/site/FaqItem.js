"use client";

// One question in FaqSection.js.
//   faq.answer   a sentence, or a list of sentences and [bold words, sentence]

import { useState } from "react";
import { H4, TEXT } from "@/components/site/styles";

// The answer grows from 0 to its natural height (grid 0fr → 1fr) while
// fading in, and the + turns into × — all on the same smooth curve.
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function FaqItem({ faq, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          className="flex w-full items-center justify-between gap-6 py-4 text-left phone:gap-4 phone:py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span className={H4}>
            {faq.question}
          </span>
          <span
            aria-hidden="true"
            className={`grid size-7 shrink-0 place-items-center text-h3 leading-none font-light transition-[rotate] duration-500 ${open ? "rotate-45" : ""}`}
            style={{ transitionTimingFunction: EASE }}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={`${id}-answer`}
        role="region"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        style={{ transitionTimingFunction: EASE }}
      >
        <div className="overflow-hidden">
          <div className={`${TEXT} max-w-[68ch] space-y-2.5 pr-4 pb-6 phone:pb-4`}>
            {[faq.answer].flat().map((part, i) =>
              Array.isArray(part) ? (
                <p key={i}>
                  <strong className="text-ink">{part[0]}</strong> {part[1]}
                </p>
              ) : (
                <p key={i}>{part}</p>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
