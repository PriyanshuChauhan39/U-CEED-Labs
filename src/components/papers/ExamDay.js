// The coming exam day, in short: a tear-off calendar with UCEED on one side
// and CEED on the other, each with its four key facts and the official
// brochure. The graph paper turns pale behind it (data-quiet="clear", see
// LiveGrid.js), and the facts have no lines of their own, so nothing competes
// with the text. Words and dates: src/data/examGuide.js.

import Reveal from "@/components/about/Reveal";
import Action from "@/components/site/Action";
import Heading from "@/components/site/Heading";
import { BELOW, DETAIL, H2, H3, SECTION, TEXT, WRAP } from "@/components/site/styles";
import { EXAM_DAY } from "@/data/examGuide";

export default function ExamDay() {
  const { lead, rest, date, note, exams } = EXAM_DAY;
  return (
    <section id="exam-day" className={`${WRAP} ${SECTION}`}>
      <div data-quiet="clear" className="mx-auto max-w-[920px]">
        <Reveal as="h2" className={`${H2} text-center`}>
          <Heading lead={lead} rest={rest} />
        </Reveal>
        <div className={`${BELOW} grid items-center gap-x-14 gap-y-12 tablet:gap-x-8 tablet:gap-y-10 phone:gap-y-9 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr]`}>
          <Reveal className="mx-auto md:col-span-2 lg:order-2 lg:col-span-1">
            <Calendar {...date} />
          </Reveal>
          {exams.map((exam, i) => (
            <Reveal key={exam.name} delay={90 + i * 90} className={i ? "lg:order-3" : "lg:order-1"}>
              <Exam {...exam} />
            </Reveal>
          ))}
        </div>
        <p className={`${DETAIL} mt-10 phone:mt-8 text-center text-balance text-muted`}>{note}</p>
      </div>
    </section>
  );
}

function Exam({ name, about, facts, brochure }) {
  return (
    <div className="text-center">
      <h3 className={`${H3} font-bold`}>{name}</h3>
      <p className={`${DETAIL} mt-1 text-muted`}>{about}</p>
      {/* Two columns that meet in the middle: each label right beside its fact */}
      <dl className={`${TEXT} mt-5 grid grid-cols-[auto_auto] justify-center gap-x-6 gap-y-2 tablet:mt-4 tablet:gap-x-5 tablet:gap-y-1.5 text-left`}>
        {facts.map(([label, value]) => (
          <div key={label} className="contents">
            <dt>{label}</dt>
            <dd className="font-bold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <Action href={brochure} tone="outline" className="mt-6 tablet:mt-5">
        {name} Brochure
      </Action>
    </div>
  );
}

function Calendar({ day, month, weekday, time }) {
  return (
    <div className="relative w-[196px] -rotate-2 tablet:w-[160px] phone:w-[146px] text-center">
      {/* The two rings it hangs on */}
      {["left-[26%]", "right-[26%]"].map((side) => (
        <span key={side} aria-hidden="true" className={`absolute -top-2.5 z-10 h-5 w-2 rounded-full border-2 border-ink bg-white ${side}`} />
      ))}
      <div className="overflow-hidden rounded-[14px] border-2 border-ink bg-white">
        <p className="border-b-2 border-ink bg-sun pt-3.5 pb-2 text-body leading-none font-bold tracking-[-0.025em]">{month}</p>
        <p className="pt-5 text-[92px] tablet:pt-4 tablet:text-[72px] phone:text-[64px] leading-[0.8] font-bold tracking-[-0.06em]">{day}</p>
        <p className="mt-4 text-body leading-none tablet:mt-3 font-bold tracking-[-0.025em]">{weekday}</p>
        <p className={`${DETAIL} mt-1.5 pb-4 tablet:mt-1 tablet:pb-3`}>{time}</p>
      </div>
    </div>
  );
}
