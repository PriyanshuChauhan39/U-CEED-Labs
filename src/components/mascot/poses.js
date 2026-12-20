// Poses of the mascot. All angles are in degrees as seen on screen:
// 0 points right, 90 down, 180 left, -90 up.
//   arms   l / r = left / right on screen: [upper arm, forearm, hand, shape]
//          shapes: fist, thumb, point, open, grip (see hands.js)
//          flip mirrors a hand, for arms that point left
//   legs   l / r: [thigh, shin, foot tilt], foot "left" or "right"
//   move   the matching animation in globals.css ("Mascot")

const FIST = { angles: [136, 72, 0], hand: "fist", size: [20.5, 13] };
const STAND = {
  l: { angles: [105.5, 105.5, 0], foot: "left" },
  r: { angles: [74.5, 74.5, 0], foot: "right" },
};
const SIDE = {
  l: { angles: [90, 90, 0], foot: "right" },
  r: { angles: [90, 90, 0], foot: "right" },
};

export const POSES = {
  // The original drawing
  thumbsUp: { arms: { l: FIST, r: { angles: [-32, -32, 0], hand: "thumb" } }, legs: STAND, move: "idle" },
  wave: { arms: { l: FIST, r: { angles: [-24, -62, -68], hand: "open", size: [17, 15] } }, legs: STAND, move: "wave" },
  point: { arms: { l: FIST, r: { angles: [-14, -10, -8], hand: "point" } }, legs: STAND, move: "point" },
  // Arms come from the caller (ExamStationery.js)
  undecided: { arms: { l: FIST, r: FIST }, legs: STAND, move: "undecided" },
  // Hands on its cheeks; goes with mouth="worried"
  worried: {
    arms: {
      l: { angles: [190, 292, 285], hand: "open", size: [20, 14] },
      r: { angles: [-12, -112, -108], hand: "open", flip: true, size: [20, 14] },
    },
    legs: STAND,
    move: "worry",
  },
  walk: {
    arms: { l: { angles: [112, 80, 80], hand: "grip" }, r: { angles: [78, 48, 48], hand: "grip" } },
    legs: SIDE,
    move: "walk",
  },
  run: {
    arms: { l: { angles: [140, 60, 40], hand: "grip" }, r: { angles: [62, -20, -30], hand: "grip" } },
    legs: SIDE,
    move: "run",
  },
  jump: {
    arms: { l: { angles: [205, 235, 240], hand: "open", flip: true }, r: { angles: [-25, -55, -60], hand: "open" } },
    legs: STAND,
    move: "jump",
  },
};
