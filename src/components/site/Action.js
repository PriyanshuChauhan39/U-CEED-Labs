// Action — the website's button: a small pill with a chevron. On hover the
// pointed "Attempted" shape rises through it; on touch screens once, when
// the button scrolls in (ScrollHover.js). No shadows.
//   tone: "ink" (black), "light" (white, for black sections),
//         "outline" (thin border), "outlineOnDark"
//   size: how important it is. Buttons side by side share one size.
//     "primary"    the one thing a page is for: Start Practising, Book a
//                  Session, Appear for the exam
//     "secondary"  the action of a smaller section, a card or a pop-up
//     "tertiary"   tools around the content: the menu bar, Back
//     "compact"    tertiary, two abreast on the small paper cards only
//   Their sizes on each layout: "Sizes" in src/app/globals.css.
//   For a button as wide as its box, add className="w-full".
//   chevron: "next", "back" (in front, pointing left) or "none"
// Without `href` it is a <button>.
// A link to a PDF of this site downloads it.

import Link from "next/link";

const TONES = {
  ink: { box: "bg-ink text-white hover:text-ink data-hovered:text-ink", fill: "bg-sun" },
  light: { box: "bg-white text-ink", fill: "bg-sun" },
  outline: { box: "border border-ink/25 text-ink hover:border-ink hover:text-white data-hovered:border-ink data-hovered:text-white", fill: "bg-ink" },
  outlineOnDark: { box: "border border-white/35 text-white hover:border-white hover:text-ink data-hovered:border-white data-hovered:text-ink", fill: "bg-white" },
};

export const SIZES = {
  primary: "h-cta-lg gap-2.5 px-10 text-cta-lg tracking-[-0.01em] tablet:px-8 phone:gap-2 phone:px-7",
  secondary: "h-cta gap-2 px-7 text-cta tablet:px-6 phone:gap-1.5 phone:px-5",
  tertiary: "h-cta-sm gap-1.5 px-5 text-detail phone:px-4",
  compact: "h-cta-xs gap-0.5 px-3 text-tag tablet:gap-0 tablet:px-2 tablet:[&_svg]:-ml-0.5 tablet:[&_svg]:size-3",
};

export default function Action({ href, tone = "ink", size = "secondary", chevron = "next", className = "", children, ...rest }) {
  const isWeb = href?.startsWith("http");
  const isFile = !isWeb && href?.endsWith(".pdf");
  const Tag = !href ? "button" : isWeb || isFile || href.startsWith("mailto:") ? "a" : Link;
  const { box, fill } = TONES[tone];
  return (
    <Tag
      {...(href ? { href } : { type: "button" })}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(isFile ? { download: true } : {})}
      className={`group/action relative isolate inline-flex items-center justify-center overflow-hidden rounded-full font-bold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-current ${SIZES[size]} ${box} ${className}`}
      data-hover={size === "primary" || size === "secondary" ? "once" : undefined}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-[-12%] top-0 -z-10 h-[170%] translate-y-[102%] transition-transform duration-500 ease-[cubic-bezier(0.2,0.75,0.2,1)] group-hover/action:translate-y-[-40%] group-data-hovered/action:translate-y-[-40%] [clip-path:polygon(50%_0,100%_38%,100%_100%,0_100%,0_38%)] motion-reduce:transition-none ${fill}`}
      />
      {chevron === "back" && <Chevron className="-ml-1 rotate-180" />}
      <span className="label">{children}</span>
      {chevron === "next" && <Chevron className="-mr-1" />}
    </Tag>
  );
}

export function Chevron({ className = "" }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
