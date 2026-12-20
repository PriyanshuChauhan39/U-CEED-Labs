// ─────────────────────────────────────────────────────────────
// The "getting ready" loading screen between choosing a paper and signing in.
// One entry per tip, shown one after another.
//   lead / rest – the headline (bold part, serif part)
//   text        – one short sentence
//   drawing     – a drawing from components/getready/kit.js
//   ground      – background colour: sun, lilac, lime, paper
// Add, remove or reorder freely; the screen adapts.
// STATUS, at the end, is the line under the loading bar.
// ─────────────────────────────────────────────────────────────

export const TIP_SECONDS = 3; // how long each tip stays
export const FINISH_SECONDS = 3.9; // "all the best!" and Chilka (getready/Finale.js), before sign-in opens

export const TIPS = [
  {
    lead: "Pencils,",
    rest: "sharpened!",
    text: "Keep two or three within reach, so a broken tip costs you nothing.",
    drawing: "pencils",
    ground: "sun",
  },
  {
    lead: "Blank sheets,",
    rest: "stacked.",
    text: "You answer on paper. Take one for each question and a few spare.",
    drawing: "sheets",
    ground: "lilac",
  },
  {
    lead: "Eraser and sharpener,",
    rest: "side by side.",
    text: "Put them next to your drawing hand, not inside the pouch.",
    drawing: "eraser",
    ground: "lime",
  },
  {
    lead: "Phone,",
    rest: "fast asleep.",
    text: "Silent and out of reach. Once the clock starts, it does not pause!",
    drawing: "phone",
    ground: "paper",
  },
];

// What is happening "behind the screen", one line after another, spread
// evenly over the loading time. {paper}, {count} and {minutes} are filled in
// with the chosen paper, e.g. "CEED Set C", 5 and 120.
export const STATUS = [
  "Setting your {paper} question paper",
  "Placing {count} questions in order",
  "Loading the exam screen",
  "Winding the clock to {minutes} minutes",
  "Saving you a seat",
];
