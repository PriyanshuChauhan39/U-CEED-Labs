// The two examinations, each as its paper on an exam desk: UCEED on a
// clipboard, CEED on a spiral notepad (ExamStationery.js). Behind each logo
// rises a pattern made from its own motif (.rising in globals.css). The
// mascot stands between them, undecided. The button leads to the next screen, where the set is chosen.

import Reveal from "@/components/about/Reveal";
import Action from "@/components/site/Action";
import Heading from "@/components/site/Heading";
import { H2, WRAP } from "@/components/site/styles";
import { Protractor, Stopwatch } from "@/components/sketch/drawings";
import Sketch from "@/components/sketch/Sketch";
import Sticker from "@/components/stickers/Sticker";
import { EXAM_TYPES, PAPER_SETS } from "@/data/exam";
import { EXAMS } from "@/data/home";
import { examHref } from "@/lib/entry";
import { getQuestions } from "@/lib/questionService";
import { CeedLogo, UceedLogo } from "./ExamLogos";
import { Clipboard, Notepad, Undecided } from "./ExamStationery";

const PAPERS = [
  {
    exam: EXAM_TYPES.UCEED,
    Holder: Clipboard,
    marker: "bg-lime",
    pattern: "rising-arrows",
    logo: <UceedLogo className="w-full max-w-[calc(250px*var(--art))]" />,
  },
  {
    exam: EXAM_TYPES.CEED,
    Holder: Notepad,
    marker: "bg-sun",
    pattern: "rising-peaks",
    logo: <CeedLogo className="h-[calc(106px*var(--art))]" />,
  },
];

// From 768px it fills the screen, below the floating header.
export default function Exams() {
  return (
    <section id="practice" data-screen className={`${WRAP} relative pt-section md:-scroll-mt-24 md:flex md:min-h-svh md:flex-col md:justify-center md:pt-20 md:pb-6`}>
      {/* In the margins, where a wide screen has room for them */}
      <Sketch boil={false} rot={-8} delay={300} className="absolute top-[30%] -left-20 w-[96px] max-xl:hidden">
        <Stopwatch />
      </Sketch>
      <Sketch boil={false} rot={10} delay={500} className="absolute -right-[88px] bottom-[18%] w-[128px] max-xl:hidden">
        <Protractor />
      </Sketch>
      <Reveal as="h2" data-quiet className={`${H2} mx-auto w-fit text-center`}>
        <Heading lead={EXAMS.lead} rest={EXAMS.rest} />
      </Reveal>
      <div data-quiet className="exam-desk relative mx-auto mt-[clamp(52px,calc(100svh-738px),80px)] grid w-full max-w-[920px] gap-12 tablet:mt-14 md:tablet:gap-6 max-md:max-w-[440px] max-md:gap-[138px] phone:mt-12 phone:gap-[124px] md:grid-cols-2">
        {PAPERS.map(({ exam, ...look }, i) => (
          <ExamPaper key={exam.id} exam={exam} {...look} delay={i * 80} first={i === 0} />
        ))}
        {/* Between the two papers; on phones, on the corner of the first */}
        <Sticker name="partB" className="absolute z-20 -top-6 -right-3 w-[96px] rotate-12 tablet:w-[76px] phone:w-[64px] md:right-1/2 md:translate-x-1/2 md:-rotate-8" />
        {/* Between the papers; on phones it stands on the second one */}
        <Undecided className="-bottom-5 left-1/2 art-150 -translate-x-1/2 max-md:hidden" />
      </div>
    </section>
  );
}

function ExamPaper({ exam, Holder, marker, pattern, logo, delay, first }) {
  const questions = getQuestions(exam.id); // every set has the same structure
  const facts = [
    { label: "Practice sets", value: PAPER_SETS.length },
    { label: "Questions per set", value: questions.length },
    { label: "Total marks", value: questions.reduce((sum, q) => sum + q.marks, 0) },
  ];
  return (
    <Reveal as="article" delay={delay} data-hover="turns" className="exam-paper relative flex flex-col">
      <Holder>
        <div className="relative isolate px-5 pb-11 text-center tablet:pb-8 phone:pb-7">
          <div aria-hidden="true" className={`rising ${pattern}`} />
          <h3 id={exam.id.toLowerCase()} className="scroll-mt-40">
            <span className="sr-only">{exam.name}</span>
            <Sketch boil={false} delay={delay} className="h-[calc(106px*var(--art))]">
              <div className="grid h-full place-items-center">{logo}</div>
            </Sketch>
          </h3>
          <p className="mx-auto mt-4 text-body leading-[1.4] text-balance tablet:mt-3 tablet:max-w-[14em]">{EXAMS.about[exam.id]}</p>
        </div>

        <div className="flex grow flex-col px-8 pb-8 tablet:px-5 tablet:pb-6 phone:pb-5">
          <div className="flex items-end justify-between gap-8 tablet:gap-5">
            <p className="shrink-0">
              <span className="-ml-1 block text-[90px] leading-[0.74] font-bold tracking-[-0.07em] tablet:text-[62px] phone:text-[56px]">{exam.durationMinutes}</span>{" "}
              {/* Marked with a highlighter */}
              <span className={`relative -ml-1.5 mt-3.5 block w-fit -rotate-2 px-2 py-1.5 text-body tablet:mt-2.5 phone:py-1 leading-none font-bold tracking-[-0.025em] ${marker}`}>minutes</span>
            </p>
            <dl className="w-full max-w-[220px] text-detail leading-[1.5]">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-3 border-b border-ink/20 py-2 phone:py-1.5">
                  <dt>{f.label}</dt>
                  <dd className="text-h4 leading-none font-bold tracking-[-0.025em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-6 text-detail leading-[1.5] text-pretty phone:mt-5">
            <span className="font-bold">You will attempt:</span> {questions.map((q) => q.type).join(", ")}.
          </p>
          <div className="mt-auto pt-6 phone:pt-5">
            <Action href={examHref(exam.id)} className="w-full">
              Attempt {exam.name} Paper
            </Action>
          </div>
        </div>
      </Holder>
      {!first && <Undecided className="bottom-full left-1/2 art-150 -translate-x-1/2 md:hidden" />}
    </Reveal>
  );
}
