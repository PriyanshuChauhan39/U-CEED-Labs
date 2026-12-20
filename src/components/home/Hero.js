// Hero — one composition: the headline, Chilka taking an exam at home
// (ExamAtHome.js), the text with its three things highlighted, and the
// buttons, with a drawing on each side (HeroDrawings.js). It fills the
// screen below the header (bar), and the picture takes the height that
// is left over. Text: HERO in src/data/home.js.

import Reveal from "@/components/about/Reveal";
import Action from "@/components/site/Action";
import Sketch from "@/components/sketch/Sketch";
import { Underline } from "@/components/sketch/drawings";
import Highlight from "@/components/site/Highlight";
import { H1, INTRO, WRAP } from "@/components/site/styles";
import { HERO } from "@/data/home";
import ExamAtHome from "./ExamAtHome";
import HeroDrawings from "./HeroDrawings";

export default function Hero() {
  return (
    <section data-screen className="relative isolate flex min-h-[calc(100svh-var(--spacing-bar)-2px)] flex-col justify-center overflow-x-clip pt-16 pb-10">
      <div className={`${WRAP} relative text-center`}>
        <HeroDrawings />
        <h1 data-quiet className={`${H1} mx-auto w-fit`}>
          <span className="block">
            <Part className="font-bold">{HERO.lead}</Part>{" "}
          </span>
          <span className="block">
            <Part className="font-second" delay={90}>{HERO.rest}</Part>{" "}
            <span className="relative inline-block">
              <Part className="font-second" delay={180}>{HERO.last}</Part>
              <Sketch className="absolute inset-0" delay={900}>
                <Underline />
              </Sketch>
            </span>
          </span>
        </h1>
        <div data-quiet className="mx-auto mt-14 max-w-[min(680px*var(--art),clamp(400px,(100svh-560px)*2.5,620px))] tablet:mt-11 phone:mt-8">
          <ExamAtHome className="rise" />
        </div>
        <Reveal as="p" data-quiet className={`${INTRO} mx-auto mt-11 max-w-[33em] tablet:mt-9 phone:mt-7`}>
          <span className="font-bold">{HERO.text}</span> <Highlight>{HERO.more}</Highlight>
        </Reveal>
        <Reveal delay={120} data-quiet className="mx-auto mt-11 flex w-fit flex-wrap justify-center gap-3 tablet:mt-8 phone:mt-7 phone:gap-2.5">
          <Action href="/practice?start" size="primary">Start Practising</Action>
          <Action href="/resources" size="primary" tone="outline">
            Explore Resources
          </Action>
        </Reveal>
      </div>
    </section>
  );
}

// The mask is a clip, not `overflow: hidden`, so both fonts keep sharing
// one baseline. The negative inset leaves room for letters like "g".
function Part({ delay = 0, className, children }) {
  return (
    <span className="inline-block [clip-path:inset(-0.1em_-0.1em_-0.12em)]">
      <span className={`line-up inline-block ${className}`} style={{ "--d": `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}
