"use client";

// ─────────────────────────────────────────────────────────────
// SiteMenu — a minimal circular menu in the top-right corner of the
// website (outside the exam monitor).
//
// How it moves:
//   • A round button with three lines.
//   • Opening: the lines morph into an ×, and the two options glide in
//     one after the other with a gentle springy settle.
//   • Closing: the options slide back towards the button.
//
// Options: "About U/CEED Labs" and "Feedback" — each opens a modal.
// Closes on a click outside, or with Escape.
// ─────────────────────────────────────────────────────────────

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import SiteModal from "./SiteModal";
import FeedbackContent from "./FeedbackContent";

// Springy "fluid" easing: overshoots slightly, then settles.
const FLUID = "cubic-bezier(0.34, 1.4, 0.64, 1)";
const SMOOTH = "cubic-bezier(0.4, 0, 0.2, 1)";
// Soft "settle" curve for the button and its morphing lines.
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

// className sets the wrapper's position (default "relative").
export default function SiteMenu({ className = "relative" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modal, setModal] = useState(null); // null | "feedback"
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);

  // While open: click outside or Escape closes the menu.
  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(e) {
      if (!wrapperRef.current?.contains(e.target)) setIsOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  function openModal(name) {
    setIsOpen(false);
    setModal(name);
  }

  const closeModal = useCallback(() => {
    setModal(null);
    buttonRef.current?.focus(); // return focus to the menu button
  }, []);

  // "About" goes to its own page; "Feedback" opens a small modal.
  const items = [
    { key: "about", label: "About", icon: <InfoGlyph />, href: "/about" },
    { key: "feedback", label: "Feedback", icon: <ChatGlyph /> },
  ];

  return (
    <div ref={wrapperRef} className={`font-body ${className}`}>
      {/* Round black menu button (no shadow): two lines that morph into an × */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close menu" : "Menu"}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="group relative z-20 grid size-11 place-items-center rounded-full bg-[#111] text-white transition-[background-color,scale] duration-300 hover:bg-[#2b2b2b] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1] motion-reduce:transition-none"
        style={{ transitionTimingFunction: EASE_OUT }}
      >
        <MorphingLines open={isOpen} />
      </button>

      {/* Options — glide in one after another */}
      <div
        role="menu"
        aria-label="Site menu"
        inert={!isOpen}
        className="absolute top-full right-0 z-10 mt-4 flex flex-col items-end gap-2.5"
      >
        {items.map((item, i) => {
          const className = `group flex items-center gap-2 rounded-full border border-[#111]/15 bg-white py-2.5 pr-5 pl-4 text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#111] hover:border-[#111] hover:bg-[#111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1] motion-reduce:transition-none ${
            isOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
          }`;
          const style = {
            transitionProperty: "translate, opacity, background-color, border-color, color",
            transitionDuration: "450ms, 300ms, 200ms, 200ms, 200ms",
            transitionTimingFunction: `${FLUID}, ${SMOOTH}, ease, ease, ease`,
            // Open: one after another. Close: together, quickly.
            transitionDelay: isOpen ? `${140 + i * 80}ms, ${140 + i * 80}ms, 0ms, 0ms, 0ms` : "0ms",
          };
          // Plain black line icon (turns white with the text on hover).
          const content = (
            <>
              {item.icon}
              {item.label}
            </>
          );
          return item.href ? (
            <Link
              key={item.key}
              href={item.href}
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className={className}
              style={style}
            >
              {content}
            </Link>
          ) : (
            <button
              key={item.key}
              type="button"
              role="menuitem"
              onClick={() => openModal(item.key)}
              className={className}
              style={style}
            >
              {content}
            </button>
          );
        })}
      </div>

      <SiteModal open={modal === "feedback"} title="Feedback" onClose={closeModal}>
        <FeedbackContent />
      </SiteModal>
    </div>
  );
}

// Two lines → × :
//   closed: a full line above a shorter one (right-aligned);
//           on hover the short line slides out to full length.
//   open:   both meet in the middle and rotate into an ×.
function MorphingLines({ open }) {
  const line =
    "absolute right-0 block h-[2px] rounded-full bg-current transition-[translate,rotate,width] duration-500 motion-reduce:transition-none";
  const ease = { transitionTimingFunction: EASE_OUT };
  return (
    <span aria-hidden="true" className="relative block h-[12px] w-[18px]">
      <span
        className={`${line} top-[2px] w-[18px] ${open ? "translate-y-[3px] rotate-45" : ""}`}
        style={ease}
      />
      <span
        className={`${line} top-[8px] ${
          open ? "w-[18px] -translate-y-[3px] -rotate-45" : "w-[11px] group-hover:w-[18px]"
        }`}
        style={ease}
      />
    </span>
  );
}

function InfoGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.75v.01" />
    </svg>
  );
}

function ChatGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z" />
    </svg>
  );
}
