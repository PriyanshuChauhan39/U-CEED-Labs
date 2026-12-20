// A persona: a wide card with a portrait on the left that looks out of its
// coloured field (personas.js), and on the right a name, age and exam, and
// one line in their own words.
//   persona   name, type, age, exam and quote (src/data/site.js)
//   Portrait  the drawing;  colour  its field
// Movement: "Persona cards" in globals.css.

import Sketch from "@/components/sketch/Sketch";
import { DETAIL, H4 } from "@/components/site/styles";

export default function PersonaCard({ persona, Portrait, colour, delay }) {
  const { name, type, age, exam, quote } = persona;
  return (
    <article className="persona flex h-full items-end gap-5 rounded-[14px] border-2 border-ink bg-white p-3 tablet:gap-3 tablet:p-2.5">
      <div className="relative art-172 shrink-0 overflow-hidden rounded-[8px] md:max-lg:w-[100px]">
        <div aria-hidden="true" className="absolute inset-x-0 top-[16.7%] bottom-0 rounded-[8px]" style={{ background: colour }} />
        <Sketch boil={false} delay={delay} className="relative">
          <Portrait />
        </Sketch>
      </div>
      <div className="flex min-w-0 flex-1 flex-col self-stretch py-2 pr-2 tablet:py-1 tablet:pr-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className={`${H4} whitespace-nowrap`}>
            {name}, {age}
          </h3>
          <p className="text-detail font-bold tablet:text-tag">{exam}</p>
        </div>
        <p className={`${DETAIL} text-muted`}>{type}</p>
        <p className={`mt-4 text-body leading-[1.5] text-pretty tablet:mt-2 tablet:text-detail`}>“{quote}”</p>
      </div>
    </article>
  );
}
