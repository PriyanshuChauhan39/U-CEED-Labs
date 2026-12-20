// Previous year papers (/papers). One row of cards per exam, a card per
// year (./PaperCard.js), then the coming exam day (./ExamDay.js) and
// the questions about it.
// The list of papers is src/data/papers.js.

import Reveal from "@/components/about/Reveal";
import Heading from "@/components/site/Heading";
import FaqSection from "@/components/site/FaqSection";
import PageIntro from "@/components/site/PageIntro";
import SitePage from "@/components/site/SitePage";
import { FIRST, H2, LEAD, WRAP } from "@/components/site/styles";
import { Compass, Protractor, SetSquare, Solids } from "@/components/sketch/drawings";
import { ABOUT_PAPERS, PAPERS } from "@/data/papers";
import { EXAM_FAQS } from "@/data/examGuide";
import ExamDay from "./ExamDay";
import PaperCard from "./PaperCard";

export default function PapersPage() {
  return (
    <SitePage>
      <PageIntro
        lead="Previous year papers,"
        rest="one card per year."
        text="Work through a paper as it was set,"
        more="then check yourself against the [answer key]."
        left={<Protractor />}
        right={<SetSquare />}
      />
      {Object.entries(PAPERS).map(([exam, papers], row) => (
        <section key={exam} aria-label={`${exam} papers`} className={row === 0 ? FIRST : "pt-27 tablet:pt-20 phone:pt-14"}>
          <Reveal as="h2" data-quiet className={`${H2} mx-auto w-fit text-center`}>
            <Heading lead={exam} rest="papers" />
          </Reveal>
          <Reveal as="p" delay={70} className={`${LEAD} ${WRAP} mt-2 text-center`}>
            <span data-quiet className="mx-auto block max-w-[54ch]">{ABOUT_PAPERS[exam]}</span>
          </Reveal>
          {/* Laptop: five in a row. Tablet: they wrap. Phone: a row to swipe.
              The top padding leaves room for the pencils, the bottom for the
              buttons: the footer would cover them. */}
          <ul data-quiet className={`${WRAP} flex gap-4 pt-16 pb-5 tablet:gap-3 tablet:pt-12 phone:pt-11 phone:pb-7 sm:gap-y-20 tablet:gap-y-14 max-sm:snap-x max-sm:scroll-px-gutter max-sm:overflow-x-auto max-sm:[scrollbar-width:none] sm:flex-wrap sm:justify-center`}>
            {papers.map((p, i) => (
              <li key={p.year} className="w-[calc((100%-64px)/5)] shrink-0 snap-start tablet:w-[158px] lg:tablet:w-[calc((100%-48px)/5)]">
                <PaperCard exam={exam} index={i + row * 2} flip={row % 2 === 1} {...p} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <ExamDay />
      <FaqSection lead="Know your exam" rest="before you sit it!" faqs={EXAM_FAQS} left={<Solids />} right={<Compass />} />
    </SitePage>
  );
}
