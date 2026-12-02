// ─────────────────────────────────────────────────────────────
// The question bank: one question paper per examination and set.
//
// To change a paper, edit its own file in this folder
// (e.g. uceed-set-b.js). To add a new set, create a file, import it
// here, and add the set letter to PAPER_SETS in src/data/exam.js.
// ─────────────────────────────────────────────────────────────

import { ceedSetA } from "./ceed-set-a";
import { ceedSetB } from "./ceed-set-b";
import { ceedSetC } from "./ceed-set-c";
import { uceedSetA } from "./uceed-set-a";
import { uceedSetB } from "./uceed-set-b";
import { uceedSetC } from "./uceed-set-c";

export const QUESTION_BANK = {
  CEED: { A: ceedSetA, B: ceedSetB, C: ceedSetC },
  UCEED: { A: uceedSetA, B: uceedSetB, C: uceedSetC },
};
