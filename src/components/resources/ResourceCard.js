// A card in the resource library, the sister of the persona cards on the
// About page: a drawing (art.js) on a coloured field, then the words.
// A real thumbnail (`thumbnail` in src/data/resources.js) takes the place of
// the drawing. Under the pointer the card lifts and its drawing stirs
// ("Resource cards" in globals.css).

import Image from "next/image";
import { LogoMark } from "@/components/papers/PaperLogo";
import { Chevron } from "@/components/site/Action";
import { DETAIL, FOCUS, H4 } from "@/components/site/styles";
import { Art } from "@/components/sketch/Pen";
import Sketch from "@/components/sketch/Sketch";
import { ART } from "./art";

export default function ResourceCard({ resource: r }) {
  return (
    <a href={r.href} data-hover="" target="_blank" rel="noopener noreferrer" className={`resource-card group flex h-full flex-col rounded-[14px] border-2 border-ink bg-white p-3.5 tablet:p-2.5 phone:p-2 ${FOCUS}`}>
      <div className="relative grid aspect-[3/2] place-items-center overflow-hidden rounded-[8px]" style={{ background: `var(--color-${r.tone})` }}>
        {r.thumbnail ? (
          <Image src={r.thumbnail} alt="" fill sizes="(min-width: 1024px) 250px, 50vw" className="object-cover" />
        ) : (
          <Sketch boil={false} className="w-[68%]">
            <Art box="0 0 120 90">{ART[r.art]}</Art>
            {r.ceedYear && <LogoMark exam="CEED" year={r.ceedYear} className="absolute top-[21%] left-[28.5%] w-[17%]" />}
          </Sketch>
        )}
      </div>
      <span className={`${H4} mt-3.5 tablet:mt-3 phone:mt-2.5`}>{r.title}</span>
      <span className="mt-0.5 text-detail leading-[1.45] text-muted">{r.tag}</span>
      <span className={`${DETAIL} mt-2 mb-3.5 text-pretty phone:mt-1.5 phone:mb-2.5`}>{r.text}</span>
      <span className={`${DETAIL} mt-auto flex flex-wrap items-center justify-between gap-x-2 border-t border-ink/20 pt-2.5 phone:pt-2`}>
        <span className="inline-flex items-center gap-0.5 font-bold">
          <span className="hover-line">{r.cta}</span>
          <Chevron className="transition-transform duration-300 group-hover:translate-x-0.5 group-data-hovered:translate-x-0.5" />
        </span>
        {r.meta !== r.tag && <span className="text-muted">{r.meta.replace("Video, ", "")}</span>}
      </span>
    </a>
  );
}
