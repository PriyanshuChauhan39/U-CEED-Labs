// Two pen drawings that frame the hero: a compass and a paper plane, level
// with the headline. Phones have no room for them.
// Place it in the `relative` box that holds the text.

import Sketch from "@/components/sketch/Sketch";
import { Compass, PaperPlane } from "@/components/sketch/drawings";

export default function HeroDrawings() {
  return (
    <>
      <Sketch boil={false} rot={-6} delay={700} className="absolute -top-2 left-[5%] -z-10 art-112 max-sm:hidden">
        <Compass />
      </Sketch>
      <Sketch boil={false} rot={-4} delay={900} className="absolute top-1 right-[4%] -z-10 art-158 max-sm:hidden">
        <PaperPlane />
      </Sketch>
    </>
  );
}
