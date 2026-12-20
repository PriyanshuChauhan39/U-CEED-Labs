"use client";

// Finale — the last seconds of the loading screen: only "all the best!" and
// Chilka. Chilka leaps off the sinking ruler and lands under the words just
// as the ripple starts (CHEER in FillingSheet.js), cheers, points the way
// and runs ahead into the examination hall.
//   seconds   since 100%
// With "reduce motion" Chilka stands there and points the way.

import { useLayoutEffect, useRef } from "react";
import Mascot from "@/components/mascot/Mascot";
import { POSES } from "@/components/mascot/poses";
import Handwriting from "@/components/sketch/Handwriting";
import Sketch from "@/components/sketch/Sketch";

// What Chilka does, and from when on
const ACTS = [
  [0, "leap"],
  [1.2, "cheer"],
  [2.35, "invite"],
  [3.5, "go"],
];
const LOOKS = {
  leap: { pose: { ...POSES.jump, legs: { l: { angles: [128, 160, 30], foot: "left" }, r: { angles: [52, 88, 0], foot: "right" } } }, move: "still", tilt: -8, look: [-3, -2] },
  cheer: { pose: "jump", move: "idle" },
  invite: { pose: "point", look: [2.4, 0], tilt: 3 },
  go: { pose: "run", tilt: 9, look: [3.6, 0] },
};

export default function Finale({ seconds }) {
  const place = useRef(null);
  const height = useRef(null);
  const act = ACTS.findLast(([from]) => seconds >= from)[1];

  // The leap: from where Chilka was on the ruler to here, in an arc
  useLayoutEffect(() => {
    const ruler = document.querySelector(".ready-chilka svg");
    if (!ruler || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = ruler.getBoundingClientRect();
    const to = place.current.getBoundingClientRect();
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.bottom - to.bottom;
    const timing = { duration: 1050, delay: 150, fill: "backwards" };
    const leaps = [
      place.current.animate([{ transform: `translateX(${x}px)` }, { transform: "none" }], { ...timing, easing: "cubic-bezier(0.3, 0.1, 0.6, 1)" }),
      height.current.animate(
        [
          { transform: `translateY(${y}px) scale(${from.width / to.width})`, easing: "cubic-bezier(0.15, 0.6, 0.4, 1)" },
          { transform: "translateY(-24px) scale(1)", offset: 0.62, easing: "cubic-bezier(0.6, 0, 0.9, 0.6)" },
          { transform: "none" },
        ],
        timing
      ),
    ];
    return () => leaps.forEach((leap) => leap.cancel());
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <p className="sr-only">All the best! The sign-in screen is opening.</p>
      <div data-quiet="words">
        <Sketch className="[--note:92px] tablet:[--note:68px] phone:[--note:46px] [@media(max-height:480px)]:[--note:64px]">
          <Handwriting size="var(--note)">all the best!</Handwriting>
        </Sketch>
      </div>
      <div ref={place} data-quiet aria-hidden="true" className="mt-9 w-[148px] tablet:mt-7 tablet:w-[112px] phone:mt-5 phone:w-[88px] [@media(max-height:480px)]:mt-4 [@media(max-height:480px)]:w-[96px]">
        <div ref={height} className="origin-bottom">
          <div className="finale-chilka" data-act={act}>
            <Mascot shadow={false} halo={4} {...LOOKS[act]} />
          </div>
        </div>
      </div>
    </div>
  );
}
