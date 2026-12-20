// The About page (/about). Everything is centred; only words right beside a
// picture start at the left: the persona cards, and "About me" on wide
// screens, where the ID card hangs next to it (below 1024px it hangs above).
// "What is" and "About me" lead with the large headings; the others are
// calmer. All wording comes from src/data/site.js.

import CreatorCard from "./CreatorCard";
import Journey from "./Journey";
import PersonaCard from "./PersonaCard";
import Recipe from "./Recipe";
import Reveal from "./Reveal";
import { BoardsToo, ClockShy, FirstTimer, StillOnOne } from "./personas";
import Action from "@/components/site/Action";
import Heading from "@/components/site/Heading";
import Highlight from "@/components/site/Highlight";
import SitePage from "@/components/site/SitePage";
import { BELOW, H1, H2, H4, INTRO, LEAD, OPENING, ROOM, WRAP } from "@/components/site/styles";
import { ArrowDown, Bulb, PaperPlane, SetSquare, Sketchbook } from "@/components/sketch/drawings";
import Handwriting from "@/components/sketch/Handwriting";
import Sketch from "@/components/sketch/Sketch";
import { ABOUT, FEEDBACK, SITE } from "@/data/site";

const MARKERS = ["var(--color-lilac)", "var(--color-sun)", "var(--color-lime)"];

export default function AboutPage() {
  return (
    // It ends with its own feedback section instead of the shared one.
    <SitePage withContact={false} postman>
      <What />
      <Why />
      <WhoFor />
      <AboutMe />
      <Feedback />
    </SitePage>
  );
}

function What() {
  return (
    <section className={`${WRAP} relative pt-40 pb-room text-center tablet:pt-28 phone:pt-20`}>
      <Sketch boil={false} rot={8} delay={600} className="absolute top-36 left-[6%] w-[92px] max-lg:hidden">
        <SetSquare />
      </Sketch>
      <Sketch boil={false} rot={8} delay={800} className="absolute top-32 right-[7%] w-[84px] max-lg:hidden">
        <Bulb />
      </Sketch>
      <div data-quiet className="mx-auto w-fit">
        <h1 className={`${H1} rise`}>
          <Heading lead={ABOUT.what.lead} rest={ABOUT.what.rest} isName />
        </h1>
        <p className={`${INTRO} rise mx-auto mt-6 max-w-[33em] phone:mt-4`} style={{ "--d": "90ms" }}>
          <span className="font-bold">{ABOUT.what.text}</span> {ABOUT.what.more}
        </p>
      </div>
      <div data-quiet className="mx-auto mt-16 w-fit tablet:mt-12 phone:mt-9">
        <Recipe parts={ABOUT.what.parts} result={ABOUT.what.result} />
      </div>
    </section>
  );
}

/* Words only: one thought, then its three parts side by side. The graph paper
   turns pale behind them. */
function Why() {
  return (
    <section className={`${WRAP} ${ROOM}`}>
      <div data-quiet="clear" className="mx-auto max-w-[960px]">
        <Reveal as="h2" className={`${H2} text-center`}>
          <Heading lead={ABOUT.why.lead} rest={ABOUT.why.rest} isName />
        </Reveal>
        <Reveal as="p" delay={80} className={`${INTRO} mx-auto mt-6 max-w-[34em] text-center phone:mt-4`}>
          <span className="font-bold">{ABOUT.why.text}</span> {ABOUT.why.more}
        </Reveal>
        <div className={`${BELOW} grid gap-x-12 gap-y-9 tablet:gap-x-8 phone:gap-y-6 md:grid-cols-3`}>
          {ABOUT.why.parts.map(({ title, text }, i) => (
            <Reveal key={title} delay={140 + i * 90} className="text-center">
              <h3 className={H4}>
                <mark className="marker" style={{ "--marker": MARKERS[i], "--i": i }}>
                  {title}
                </mark>
              </h3>
              <p className={`${LEAD} mx-auto mt-3 max-w-[36em] phone:mt-2`}>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const CARDS = [
  { Portrait: FirstTimer, colour: "var(--color-sun)" },
  { Portrait: BoardsToo, colour: "var(--color-lilac)" },
  { Portrait: ClockShy, colour: "var(--color-lime)" },
  { Portrait: StillOnOne, colour: "var(--color-pink)" },
];

/* Four wide cards, two by two; one below the other on phones. */
function WhoFor() {
  return (
    <section className={`${WRAP} ${ROOM}`}>
      <Reveal as="h2" data-quiet className={`${H2} mx-auto w-fit text-center`}>
        <Heading lead={ABOUT.whoFor.lead} rest={ABOUT.whoFor.rest} />
      </Reveal>
      <ul data-quiet className={`persona-row ${BELOW} mx-auto grid max-w-[960px] gap-5 tablet:gap-3 md:grid-cols-2`}>
        {ABOUT.whoFor.personas.map((persona, i) => (
          <Reveal as="li" key={persona.name} delay={(i % 2) * 90} data-hover="">
            <PersonaCard persona={persona} {...CARDS[i]} delay={250 + i * 150} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* The ID card never quite comes to rest. It hangs beside the words on wide
   screens, and above them, everything centred, on phones and tablets. */
function AboutMe() {
  const { lead, rest, text, journey, story } = ABOUT.creator;
  return (
    <section className={ROOM}>
      <div className={`${WRAP} grid items-center gap-x-24 gap-y-12 tablet:gap-x-12 phone:gap-y-8 lg:grid-cols-[auto_1fr]`}>
        <Reveal className="mx-auto">
          <div data-quiet className="id-hang">
            <CreatorCard />
          </div>
        </Reveal>
        <div data-quiet className="max-lg:text-center">
          <Reveal as="h2" className={H1}>
            <Heading lead={lead} rest={rest} />
          </Reveal>
          <Reveal as="p" delay={80} className={`${OPENING} mt-5 max-w-[30em] max-lg:mx-auto max-lg:text-balance phone:mt-3`}>
            {text}
          </Reveal>
          <Reveal delay={150} className="mt-9 phone:mt-7">
            <Journey stops={journey} />
          </Reveal>
          <Story {...story} />
        </div>
      </div>
    </section>
  );
}

/* Written beside the text like a note in a margin. */
function Story({ title, text, more }) {
  return (
    <div className="mt-11 tablet:mt-9 phone:mt-7">
      <h3 className="sr-only">{title}</h3>
      <Sketch boil={false} delay={300} className="flex max-lg:justify-center">
        <div className="flex items-start gap-2 -rotate-2">
          <Handwriting size="var(--hand)">{title}</Handwriting>
          <div className="w-9 translate-y-3.5 tablet:w-7">
            <ArrowDown />
          </div>
        </div>
      </Sketch>
      <Reveal as="p" delay={150} className={`${OPENING} mt-5 max-w-[32em] max-lg:mx-auto max-lg:text-balance phone:mt-3`}>
        <span className="font-bold">{text}</span>{" "}
        <Highlight>{more}</Highlight>
      </Reveal>
    </div>
  );
}

function Feedback() {
  return (
    <section id="feedback" className={`${WRAP} ${ROOM} relative text-center`}>
      <Sketch boil={false} rot={-6} className="absolute top-36 left-[7%] w-[116px] max-lg:hidden">
        <Sketchbook />
      </Sketch>
      <Sketch boil={false} delay={300} className="absolute top-32 right-[6%] w-[150px] max-lg:hidden">
        <PaperPlane />
      </Sketch>
      <div data-quiet className="mx-auto w-fit">
        <Reveal as="h2" className={H2}>
          <Heading lead={FEEDBACK.lead} rest={FEEDBACK.rest} />
        </Reveal>
        <Reveal as="p" delay={70} className={`${LEAD} mx-auto mt-2 max-w-[50ch]`}>
          {FEEDBACK.text}
        </Reveal>
        <Reveal delay={140} className="mt-5 flex flex-wrap justify-center gap-2.5">
          <Action href={SITE.feedbackFormUrl}>Share feedback</Action>
          <Action href={`mailto:${SITE.contactEmail}`} tone="outline">
            Email us
          </Action>
        </Reveal>
      </div>
    </section>
  );
}
