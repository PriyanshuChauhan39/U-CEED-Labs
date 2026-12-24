"use client";

// The website header: a small floating bar with the wordmark, page links
// and the main button. Below 768px the links move into a panel that opens
// under the bar and closes with Escape, the button, or a chosen link.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Action from "./Action";
import MorphingLines from "./MorphingLines";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "/papers", label: "Previous Year Papers" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];
const FOCUS = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef(null);

  // While the menu is open: Escape closes it and the page behind can't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Turning a tablet or widening the window brings the normal links back.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-3 z-40 px-gutter">
      {/* Round ends like the button inside: half the bar's height (plus its
          border), so the corners stay the same when the menu opens. */}
      <div className="mx-auto max-w-[900px] rounded-[calc(var(--spacing-bar)/2+1px)] border border-ink/10 bg-paper">
        <div className="flex h-bar items-center justify-between gap-4 pr-2 pl-6 phone:pr-1 phone:pl-5">
          <Link href="/" onClick={close} className={`text-body font-bold tracking-[-0.03em] ${FOCUS}`}>
            {SITE.name}
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-6 tablet:gap-5 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`py-1.5 text-detail font-medium ${FOCUS}`}
              >
                <span className="hover-line">{l.label}</span>
              </Link>
            ))}
            <Action href="/practice?start" size="tertiary">
              Start Practising
            </Action>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="group grid size-10 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink lg:hidden"
          >
            <MorphingLines open={open} />
          </button>
        </div>

        {/* Opens by growing from 0 to its own height */}
        <div
          id="mobile-menu"
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="overflow-hidden">
            <div className="px-6 pt-1 pb-6 phone:px-5 phone:pb-5">
              <ul>
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} aria-current={pathname === l.href ? "page" : undefined} className={`block py-2.5 text-h4 font-medium tracking-[-0.025em] ${FOCUS}`}>
                      <span className="hover-line">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Action href="/practice?start" onClick={close} className="mt-4 w-full">
                Start Practising
              </Action>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
