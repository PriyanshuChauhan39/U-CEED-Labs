"use client";

// The pop-up of the exam page: a coloured panel with the mascot at work,
// then a headline, a text and buttons that fill the width. It covers the
// whole window; the browser keeps the keyboard inside it.
// Used by LeaveDialog and HelpDialog.
//
//   ground     colour of the panel, e.g. "bg-sun"
//   label, aside   small texts at the top left and right of the panel
//   scene      the drawing (DialogScenes.js)
//   onClose    called for the Escape key
//   children   two buttons (site/Action.js, size "fill")

import { useEffect, useId, useRef } from "react";
import Heading from "@/components/site/Heading";
import { H2 } from "@/components/site/styles";

export default function Dialog({ role, ground, label, aside, scene, lead, rest, text, onClose, children }) {
  const ref = useRef(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      data-own-cursor=""
      role={role}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="exam-dialog font-body m-auto w-[calc(100%-2rem)] max-w-[500px] tablet:max-w-[440px] phone:w-[calc(100%-2*var(--spacing-gutter))] phone:rounded-[18px] overflow-x-hidden overflow-y-auto rounded-[22px] bg-paper text-ink"
    >
      <div className={`px-8 pt-5 phone:px-5 phone:pt-4 ${ground}`}>
        <div className="flex items-center justify-between gap-4 text-detail font-bold">
          <span>{label}</span>
          <span className="tabular-nums">{aside}</span>
        </div>
        <div className="mx-auto mt-2 max-w-[370px] tablet:max-w-[300px] phone:max-w-[230px] [@media(max-height:560px)]:hidden">{scene}</div>
        <div className="h-5 [@media(min-height:561px)]:hidden" />
      </div>
      <div className="px-8 pt-7 pb-8 text-center phone:px-5 phone:pt-5 phone:pb-5">
        <h2 id={`${id}-title`} className={H2}>
          <Heading lead={lead} rest={rest} />
        </h2>
        <p id={`${id}-text`} className="mx-auto mt-3.5 max-w-[46ch] text-body phone:mt-2.5 leading-[1.6] text-pretty text-muted">
          {text}
        </p>
        <div className="mt-7 grid gap-2.5 phone:mt-5 phone:gap-2 sm:grid-cols-2">{children}</div>
      </div>
    </dialog>
  );
}
