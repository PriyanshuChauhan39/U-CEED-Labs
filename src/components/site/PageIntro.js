// The centred opening of an inner page, with one drawing on each side (above
// the title on phones).
//   text       one sentence
//   more       a second one; words in [brackets] are highlighted
//   children   anything below it

import Reveal from "@/components/about/Reveal";
import Sketch from "@/components/sketch/Sketch";
import Heading from "./Heading";
import Highlight from "./Highlight";
import { H1, INTRO, LEAD, WRAP } from "./styles";

export default function PageIntro({ lead, rest, text, more, left, right, children }) {
  return (
    <section className={`${WRAP} relative pt-32 pb-first text-center tablet:pt-28 phone:pt-[100px]`}>
      <Sketch boil={false} className="absolute top-20 left-[5%] art-116 tablet:left-gutter phone:top-7" rot={-6} delay={300}>
        {left}
      </Sketch>
      <Sketch boil={false} className="absolute top-20 right-[6%] art-104 tablet:right-gutter phone:top-6" rot={6} delay={600}>
        {right}
      </Sketch>
      <div data-quiet className="relative mx-auto w-fit">
        <h1 className={`${H1} rise mx-auto max-w-[13em]`}>
          <Heading lead={lead} rest={rest} />
        </h1>
        <Reveal as="p" delay={90} className={`mx-auto mt-6 phone:mt-4 ${more ? `${INTRO} max-w-[30em]` : LEAD}`}>
          <span className={more && "font-bold"}>{text}</span>{" "}
          {more && <Highlight>{more}</Highlight>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
