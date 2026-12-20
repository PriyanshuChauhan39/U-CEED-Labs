// How a visitor arrives at the practice page, read from its address:
//   /practice?start              a "Start Practising" button: choose a paper
//   /practice?exam=CEED&set=B    that paper is chosen
//   /practice?exam=CEED          an "Attempt CEED Paper" button: only the set is left to choose
//   /practice                    neither: choose a paper too

import { EXAM_TYPES, PAPER_SETS } from "@/data/exam";

export const examHref = (examId) => `/practice?exam=${examId}`;

export function readEntry() {
  const params = new URLSearchParams(window.location.search);
  const examId = params.get("exam");
  const setId = params.get("set");
  if (Object.hasOwn(EXAM_TYPES, examId ?? "")) return PAPER_SETS.includes(setId) ? { examId, setId } : { examId };
  return params.has("start") ? {} : null;
}

/** Once the choice is made, a refresh should not ask for it again. */
export function clearEntry() {
  window.history.replaceState(null, "", "/practice");
}
