// Two fonts, one rule:
//   Newsreader (serif)  only in headings, as their second half. <Heading>
//                       sets it; don't use `font-second` anywhere else.
//   Satoshi (sans)      everything else: paragraphs, labels, buttons, numbers.
//                       Stress words with bold or a marker, not with serif.
//
// The one type scale and the shared spaces of the website. Use these instead
// of new sizes, so every page looks the same. Each name has three sizes, for
// desktop, tablet and phone. The numbers are in one table: "Sizes" in
// src/app/globals.css.
//   H1      page title               H3   large subheading
//   H2      section title            H4   card title or label
//   INTRO   the line under a main heading: opens in bold, goes on in regular
//   OPENING the first paragraph of a long text
//   LEAD    the line under a heading, centred; TEXT is the same size for
//           reading
//   DETAIL  small print and card texts. Tags and tiny buttons: text-tag.
//
// Space: SECTION is the gap above every section, FIRST the same gap under a
// page's opening, which brings part of it along, ROOM equal space above and
// below a section (About and Resources), and BELOW the one between a heading
// and its content. WRAP holds the content and keeps the sides free.
export const SECTION = "pt-section";
export const FIRST = "pt-first";
export const ROOM = "py-room";
export const BELOW = "mt-below";
export const WRAP = "mx-auto w-full max-w-[1080px] px-gutter";
export const H1 = "font-display text-h1 leading-[1.1] tracking-[-0.035em] text-balance";
export const H2 = "font-display text-h2 leading-[1.18] tracking-[-0.03em] text-balance";
export const H3 = "font-display text-h3 leading-[1.2] tracking-[-0.03em] text-balance";
export const H4 = "font-display text-h4 leading-[1.25] font-bold tracking-[-0.025em] text-balance";
export const INTRO = "font-display text-intro leading-[1.5] tracking-[-0.025em] text-balance";
export const OPENING = "text-opening leading-[1.55] tracking-[-0.01em] text-pretty text-ink";
export const LEAD = "text-body leading-[1.6] text-muted text-balance";
export const TEXT = "text-body leading-[1.6] text-pretty text-muted";
export const DETAIL = "text-detail leading-[1.5]";
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink";
