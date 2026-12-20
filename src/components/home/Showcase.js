// What the practice gives you, on black. The section opens from the pentagon of the
// question palette to the full screen as it scrolls in (.bloom), and fills it.

import Reveal from "@/components/about/Reveal";
import Heading from "@/components/site/Heading";
import Action from "@/components/site/Action";
import { H2, WRAP } from "@/components/site/styles";
import LiveGrid from "@/components/sketch/LiveGrid";
import { SHOWCASE } from "@/data/home";
import { getExamConfig } from "@/lib/questionService";
import FeatureTabs from "./FeatureTabs";

// The minutes come from the exam settings, so they are never out of date.
const features = SHOWCASE.features.map((f) => ({
  ...f,
  points: f.points.map((p) => p.replace(/\{(\w+)\}/g, (_, exam) => getExamConfig(exam).durationMinutes)),
}));

export default function Showcase() {
  return (
    <section id="interface" data-screen className="bloom relative isolate mt-section bg-ink text-white md:mt-0 md:-scroll-mt-24 md:flex md:min-h-svh md:flex-col md:justify-center">
      <LiveGrid />
      <div className={`${WRAP} pt-24 pb-12 text-center tablet:pt-20 max-md:pb-16 phone:pt-16`}>
        <div data-quiet className="mx-auto w-fit">
          <Reveal as="h2" className={H2}>
            <Heading lead={SHOWCASE.lead} rest={SHOWCASE.rest} />
          </Reveal>
        </div>
        <Reveal delay={80}>
          <FeatureTabs features={features} />
        </Reveal>
        <Action href="/practice?start" tone="light" size="primary" className="mt-16 tablet:mt-12 phone:mt-9">
          Start Practising
        </Action>
      </div>
    </section>
  );
}
