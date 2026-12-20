// Resource library (/resources): a filterable shelf, one-to-one
// mentorship, then every channel to follow. Content comes from
// src/data/resources.js.

import Image from "next/image";
import Reveal from "@/components/about/Reveal";
import Action from "@/components/site/Action";
import Heading from "@/components/site/Heading";
import PageIntro from "@/components/site/PageIntro";
import SitePage from "@/components/site/SitePage";
import { H2, LEAD, ROOM, WRAP } from "@/components/site/styles";
import Sketch from "@/components/sketch/Sketch";
import { Bulb, PaperPlane, Sketchbook } from "@/components/sketch/drawings";
import { FOLLOW, LEARN, MENTORSHIP, SKETCHING } from "@/data/resources";
import { CREATOR, SOCIALS } from "@/data/site";
import ResourceGrid from "./ResourceGrid";
import SessionCard from "./SessionCard";
import SocialStickers from "./SocialStickers";

const SHELVES = [
  { id: LEARN.id, heading: LEARN.heading, items: [LEARN.feature, ...LEARN.items] },
  { id: SKETCHING.id, heading: SKETCHING.heading, items: SKETCHING.items },
  { id: "reading", heading: "Books & articles", items: LEARN.reading },
];

export default function ResourcesPage() {
  return (
    <SitePage>
      <PageIntro
        lead="The resource library,"
        rest="small on purpose."
        text="A short list worth your time."
        more="[Videos], [drawing lessons] and [reading], picked for the months before UCEED and CEED."
        left={<Sketchbook />}
        right={<Bulb />}
      />
      <div id="library" data-quiet className={`${WRAP} pb-room`}>
        <ResourceGrid shelves={SHELVES} />
      </div>
      <Mentorship />
      <Follow />
    </SitePage>
  );
}

function Mentorship() {
  return (
    <section id="mentorship" className={`${WRAP} ${ROOM} text-center`}>
      <Reveal data-quiet className="mx-auto flex w-fit flex-col items-center">
        <span className="relative block art-192 aspect-square overflow-hidden rounded-full">
          <Image src={CREATOR.photo} alt={CREATOR.name} fill sizes="192px" className="object-cover object-[50%_35%]" />
        </span>
        <h2 className={`${H2} mt-8 tablet:mt-6`}>
          <Heading lead={`${MENTORSHIP.heading},`} rest="one to one." />
        </h2>
        <p className={`${LEAD} mt-2 max-w-[52ch]`}>{MENTORSHIP.text}</p>
      </Reveal>
      <ul data-quiet className="ticket-row mx-auto mt-below grid max-w-[220px] gap-5 md:max-w-[750px] md:grid-cols-3 md:gap-6">
        {MENTORSHIP.sessions.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 70}>
            <SessionCard session={s} />
          </Reveal>
        ))}
      </ul>
      <div data-quiet className="mx-auto mt-14 flex w-fit flex-wrap justify-center gap-3 tablet:mt-10 phone:mt-8 phone:gap-2.5">
        <Action href={MENTORSHIP.profile} size="primary">
          Book a Session
        </Action>
        <Action href={SOCIALS.youtube} size="primary" tone="outline">
          Learn Free on YouTube
        </Action>
      </div>
    </section>
  );
}

function Follow() {
  return (
    <section id="follow" className={`${WRAP} ${ROOM} relative text-center`}>
      <Sketch boil={false} className="absolute top-12 right-[4%] art-150 max-lg:hidden">
        <PaperPlane />
      </Sketch>
      <Reveal as="h2" data-quiet className={`${H2} mx-auto w-fit`}>
        <Heading lead={FOLLOW.heading} rest={FOLLOW.rest} />
      </Reveal>
      <Reveal as="p" delay={70} data-quiet className={`${LEAD} mx-auto mt-2 max-w-[52ch]`}>
        {FOLLOW.text}
      </Reveal>
      <SocialStickers channels={FOLLOW.channels} />
    </section>
  );
}
