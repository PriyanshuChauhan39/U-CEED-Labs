// ─────────────────────────────────────────────────────────────
// Examination settings. Change these values to adjust the exams.
// ─────────────────────────────────────────────────────────────

// Shared labels used on every examination.
export const EXAM = {
  title: "Part B Practice",
  sectionLabel: "Part B",
};

// Each examination the student can pick on the sign-in screen.
// The number of questions comes from the question papers themselves
// (src/data/questions/), so it can never get out of sync.
export const EXAM_TYPES = {
  CEED: { id: "CEED", name: "CEED", durationMinutes: 120 },
  UCEED: { id: "UCEED", name: "UCEED", durationMinutes: 60 },
};

// Paper sets available for every examination.
export const PAPER_SETS = ["A", "B", "C"];
