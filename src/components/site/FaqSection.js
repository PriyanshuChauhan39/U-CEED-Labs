// The website's one FAQ section: a heading, a white sheet with the questions
// and, on wide screens, a drawing on each side. The homepage and /papers
// both use it, so questions look the same everywhere.
//   faqs          [{ question, answer }], see FaqItem.js
//   left, right   the drawings

import Reveal from "@/components/about/Reveal";
import Sketch from "@/components/sketch/Sketch";
import { Bulb, Doubts } from "@/components/sketch/drawings";
import FaqItem from "./FaqItem";
import Heading from "./Heading";
import { BELOW, H2, SECTION, WRAP } from "./styles";

export default function FaqSection({ id = "faqs", lead, rest, faqs, left = <Doubts />, right = <Bulb /> }) {
  return (
    <section id={id} className="relative isolate">
      <div className={`${WRAP} relative ${SECTION}`}>
        <Sketch className="absolute top-28 left-8 w-28 max-lg:hidden" rot={-6}>
          {left}
        </Sketch>
        <Sketch className="absolute right-10 bottom-2 w-24 max-lg:hidden" rot={8} delay={500}>
          {right}
        </Sketch>
        <Reveal as="h2" data-quiet className={`${H2} mx-auto w-fit text-center`}>
          <Heading lead={lead} rest={rest} />
        </Reveal>
        <Reveal data-quiet className={`mx-auto ${BELOW} max-w-[700px] divide-y divide-ink/15 rounded-[22px] border border-ink/15 bg-white px-8 py-2 tablet:px-6 phone:rounded-[18px] phone:px-4 phone:py-1`}>
          {faqs.map((faq, i) => (
            <FaqItem key={faq.question} faq={faq} id={`${id}-${i}`} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
