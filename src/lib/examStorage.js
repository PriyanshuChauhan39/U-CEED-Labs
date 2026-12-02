// Saves the exam in the browser (localStorage) so that refreshing the
// page doesn't lose the timer, the current question or the statuses.
// Nothing is sent to a server.

import { getQuestions, DEFAULT_EXAM, DEFAULT_SET } from "./questionService";

const KEY = "designprep-exam-v1";

export function loadExam() {
  if (typeof window === "undefined") return null; // on the server there is no storage
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved) return null;

    // Older saves (before CEED/UCEED) were always CEED Set A.
    const examId = saved.examId ?? DEFAULT_EXAM;
    const setId = saved.setId ?? DEFAULT_SET;

    // Ignore saved data that doesn't match its question paper
    // (except on the sign-in screen, where nothing is chosen yet).
    if (saved.phase !== "welcome" && saved.statuses?.length !== getQuestions(examId, setId).length) {
      return null;
    }
    return saved.phase === "welcome" ? saved : { ...saved, examId, setId };
  } catch {
    return null;
  }
}

export function saveExam(exam) {
  try {
    localStorage.setItem(KEY, JSON.stringify(exam));
  } catch {
    // Storage can be unavailable (e.g. private mode). The exam still works.
  }
}

export function clearExam() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
