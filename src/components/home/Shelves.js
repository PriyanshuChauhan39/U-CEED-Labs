// Doors to the two other pages, each with a hand of cards that fans out
// as it scrolls in.

import Link from "next/link";
import Reveal from "@/components/about/Reveal";
import { Chevron } from "@/components/site/Action";
import { LOOKS } from "@/components/papers/PaperCard";
import { LogoMark } from "@/components/papers/PaperLogo";
import Heading from "@/components/site/Heading";
import { FOCUS, H2, H3, LEAD, SECTION, WRAP } from "@/components/site/styles";
import { Art, Line } from "@/components/sketch/Pen";
import Sketch from "@/components/sketch/Sketch";
import { VINYL } from "@/components/stickers/Sticker";
import { SHELVES } from "@/data/home";

// Both exams take turns, using the years whose logo has a compact symbol.
const PAPER_COVERS = [
  { exam: "CEED", year: 2022 },
  { exam: "UCEED", year: 2023 },
  { exam: "CEED", year: 2024 },
  { exam: "UCEED", year: 2025 },
  { exam: "CEED", year: 2026 },
];
// What the library holds: a word, a colour and a small drawing (80 × 60 box).
const LIBRARY_COVERS = [
  { word: "Read", colour: VINYL.lilac, lines: ["M40 17C31 9 19 8 7 10c-1 12-1 24 0 36 12-2 24-1 33 6", "M40 17C49 9 61 8 73 10c1 12 1 24 0 36-12-2-24-1-33 6", "M40 17c1 12 1 23 0 35"] },
  { word: "Watch", colour: VINYL.orange, lines: ["M12 9c19-2 38-2 56 0 2 14 2 28 0 42-19 2-38 2-56 0-2-14-2-28 0-42z", "M33 21c6 3 11 6 17 9-6 4-11 7-17 10-1-6-1-13 0-19z"] },
  { word: "Draw", colour: VINYL.yellow, lines: ["M30 40L60 8l9 8-31 32-11 4z", "M53 15l9 9", "M6 52c5-9 9-9 10-2s5 6 9-1"] },
  { word: "Learn", colour: VINYL.lime, lines: ["M32 42c0-7-9-11-9-21C23 11 31 5 40 5s17 6 17 16c0 10-9 14-9 21-5 1-11 1-16 0z", "M33 49c5 1 10 1 14 0", "M36 56c3 1 6 1 8 0"] },
  { word: "Join", colour: VINYL.pink, lines: ["M12 7c19-2 38-2 56 0 3 12 3 24 0 35-11 1-22 2-32 1L23 54l1-12-12-1C9 30 9 18 12 7z", "M27 25v.4M40 25v.4M53 25v.4"] },
];

export default function Shelves() {
  return (
    <section id="library" className={`${WRAP} ${SECTION} pb-room`}>
      <Reveal as="h2" data-quiet className={`${H2} mx-auto w-fit text-center`}>
        <Heading lead={SHELVES.lead} rest={SHELVES.rest} />
      </Reveal>
      <div data-quiet className="mt-14 grid gap-4 tablet:mt-11 phone:mt-9 phone:gap-11 md:grid-cols-2 max-md:gap-11">
        <Shelf href="/papers" {...SHELVES.papers}>
          {PAPER_COVERS.map(({ exam, year }, i) => {
            const { frame, ink, cover, size } = LOOKS[exam][year];
            return (
              <Sheet key={year} i={i} word={year} style={{ background: frame, color: ink }}>
                <span className="grid h-full place-items-center rounded-[8px]" style={{ background: cover }}>
                  <LogoMark exam={exam} year={year} className={`[translate:var(--shift)] ${size[0]}`} />
                </span>
              </Sheet>
            );
          })}
        </Shelf>
        <Shelf href="/resources" {...SHELVES.library}>
          {LIBRARY_COVERS.map(({ word, colour, lines }, i) => (
            <Sheet key={word} i={i} word={word} style={{ background: colour, color: "var(--color-ink)" }}>
              <span className="grid h-full place-items-center">
                <Sketch boil={false} delay={i * 120} className="art-64 [translate:var(--shift)]">
                  <Art box="0 0 80 60">
                    <g strokeWidth="3.6">
                      {lines.map((d, n) => (
                        <Line key={d} i={n * 3} d={d} />
                      ))}
                    </g>
                  </Art>
                </Sketch>
              </span>
            </Sheet>
          ))}
        </Shelf>
      </div>
    </section>
  );
}

function Shelf({ href, title, text, children }) {
  return (
    <Reveal>
      <Link href={href} data-hover="" className={`group mx-auto flex w-fit flex-col items-center rounded-[22px] text-center ${FOCUS}`}>
        <span aria-hidden="true" className="fan relative isolate block h-[calc(154px*var(--art))] art-116">
          {children}
        </span>
        <span className={`${H3} mt-14 inline-flex items-center gap-1.5 font-bold tablet:mt-10 phone:mt-8`}>
          <span className="hover-line">{title}</span>
          <Chevron className="mt-1 size-[0.75em] transition-transform duration-300 group-hover:translate-x-1 group-data-hovered:translate-x-1" />
        </span>
        <span className={`${LEAD} mt-2`}>{text}</span>
      </Link>
    </Reveal>
  );
}

// A card with a word at its foot. The middle one lies on top, so the others
// keep their word and drawing (--shift) on the side that shows. On hover each lifts a little, the outer ones last.
function Sheet({ i, word, style, children }) {
  const side = Math.sign(i - 2);
  return (
    <span
      className="absolute inset-0 flex flex-col rounded-[14px] p-1.5 tablet:rounded-[10px] tablet:p-1 transition-[translate] duration-500 ease-out group-hover:-translate-y-2 group-data-hovered:-translate-y-2"
      style={{ ...style, "--i": i - 2, "--shift": `${side * 18}%`, zIndex: 2 - Math.abs(i - 2), transitionDelay: `${Math.abs(i - 2) * 50}ms` }}
    >
      <span className="block min-h-0 grow">{children}</span>
      <span className={`px-1 pt-1.5 pb-0.5 text-[16px] leading-none font-bold tracking-[-0.03em] tablet:text-[11px] lg:pt-2 lg:pb-1 ${["text-left", "text-center", "text-right"][side + 1]}`}>{word}</span>
    </span>
  );
}
