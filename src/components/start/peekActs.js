// How Chilka comes out from behind an examination card, and how it leaves.
// Each card goes through its own list, one entry for every time the card is
// picked, and then starts again. Both lists are written for the right-hand
// card; the left-hand one is mirrored.
//   name    its path: "Chilka behind the cards" in globals.css
//   ms      how long coming in takes
//   coming  pose on the way (`inward`: faces the card)
//   there   pose once it stands next to the card
//   out     how it leaves: dash (behind the card), away (off the page),
//           sink (into a hole)
//   small   the version for small screens: up, jump, twice, tilt

import { POSES } from "@/components/mascot/poses";

const { l: HIP } = POSES.thumbsUp.arms; // the left hand on its hip
const HIP_R = { angles: [44, 108, 180], hand: "fist", flip: true, size: [20.5, 13] };
const OPEN = POSES.jump.arms; // both hands up
const STAR = { l: { angles: [125, 115, 0], foot: "left" }, r: { angles: [55, 65, 0], foot: "right" } };
const stand = (arms, legs = POSES.thumbsUp.legs) => ({ arms, legs, move: "idle" });

const walk = {
  name: "walk",
  ms: 1150,
  coming: { pose: "walk", look: [3, 0] },
  there: { pose: "wave" },
  out: "away",
  small: "jump",
};
const umbrella = {
  name: "umbrella",
  ms: 2100,
  coming: { pose: stand({ l: OPEN.l, r: { angles: [-70, -85, -90], hand: "grip" } }), look: [0, 4], mouth: "oh" },
  there: { pose: stand({ l: HIP, r: { angles: [-30, -70, -75], hand: "open" } }), look: [2.5, -4] }, // bye, umbrella
  out: "dash",
  small: "up",
};
const run = {
  name: "run",
  ms: 1250,
  coming: { pose: "run", look: [3, 0], inward: true },
  there: { pose: stand({ l: HIP, r: HIP_R }), look: [-2.5, 0] },
  out: "sink",
  small: "tilt",
};
const hole = {
  name: "hole",
  ms: 1300,
  coming: { pose: stand(OPEN), look: [0, -3] },
  there: { pose: stand(OPEN) },
  out: "dash",
  small: "twice",
};

const over = {
  name: "over",
  ms: 1900,
  coming: { pose: stand(OPEN, STAR), look: [3, 3] },
  there: { pose: stand({ l: { angles: [190, 178, 180], hand: "open", flip: true }, r: { angles: [-12, -4, 0], hand: "open" } }) }, // ta-da
  out: "dash",
  small: "twice",
};
const moonwalk = {
  name: "moonwalk",
  ms: 2100,
  coming: { pose: "walk", look: [3, 0] },
  there: { pose: stand({ l: HIP, r: { angles: [-48, -66, -72], hand: "point", size: [17, 14] } }), look: [3, -2] },
  out: "away",
  small: "jump",
};
const shy = {
  name: "shy",
  ms: 2100,
  coming: { pose: stand({ l: HIP, r: HIP }), look: [3, 1], mouth: "oh" },
  there: { pose: stand({ l: HIP, r: POSES.worried.arms.r }), look: [-2, 2] },
  out: "sink",
  small: "tilt",
};
const cartwheel = {
  name: "cartwheel",
  ms: 1100,
  coming: { pose: stand(OPEN, STAR) },
  there: { pose: stand({ l: HIP, r: { angles: [30, 70, 80], hand: "open" } }), look: [0, 3], mouth: "oh" }, // dizzy
  out: "away",
  small: "up",
};

export const ACTS = {
  UCEED: [walk, umbrella, run, hole],
  CEED: [over, moonwalk, shy, cartwheel],
};
