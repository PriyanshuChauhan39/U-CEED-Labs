"use client";

// ─────────────────────────────────────────────────────────────
// SiteModal — a centred dialog (used for Feedback), styled like the
// About page: white rounded card, big Bricolage Grotesque title,
// DM Sans text, hairline divider, round outlined close button.
//
// • Rendered into <body> (a "portal") so it always sits above
//   everything, including the cubicle illustration.
// • Closes with the × button, the Escape key, or a click on the
//   backdrop.
// • Fades in and rises slightly; while closed it stays hidden and
//   "inert" (can't be clicked or tabbed into).
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function SiteModal({ open, title, onClose, size = "md", children }) {
  const closeRef = useRef(null);

  // Escape closes; when opening, move keyboard focus into the dialog.
  useEffect(() => {
    if (!open) return;
    // The dialog becomes visible instantly when opened, so it can take focus now.
    closeRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const width = size === "lg" ? "max-w-[680px]" : "max-w-[520px]";

  return createPortal(
    <div
      // Opening: becomes visible at once (so focus works), then fades in.
      // Closing: fades out, then becomes hidden.
      className={`font-body fixed inset-0 z-[100] flex items-center justify-center p-4 duration-300 sm:p-6 ${
        open
          ? "visible opacity-100 transition-opacity"
          : "invisible opacity-0 transition-[opacity,visibility]"
      }`}
      style={{ transitionTimingFunction: EASE }}
      inert={!open}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#111]/40 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-modal-title"
        className={`relative flex max-h-[88dvh] w-full ${width} flex-col overflow-hidden rounded-[28px] bg-white text-[#111] transition-[translate,scale] duration-500 ${
          open ? "translate-y-0 scale-100" : "translate-y-4 scale-[0.98]"
        }`}
        style={{ transitionTimingFunction: EASE }}
      >
        <div className="flex shrink-0 items-start justify-between gap-6 px-7 pt-7 pb-5 sm:px-9 sm:pt-9">
          <h2
            id="site-modal-title"
            className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em] sm:text-[40px]"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[#111]/15 text-[22px] leading-none transition-colors hover:border-[#111] hover:bg-[#111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1]"
          >
            ×
          </button>
        </div>

        {/* Body scrolls when content is long */}
        <div className="min-h-0 flex-1 overflow-y-auto border-t border-[#111]/10">{children}</div>
      </div>
    </div>,
    document.body
  );
}
