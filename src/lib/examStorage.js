// A safety copy of the exam in this browser tab (sessionStorage), for when
// the browser itself crashes or a phone unloads the page in the background
// while the student is drawing. Leaving the exam erases it on purpose
// (see DesignPrepApp.js). Nothing is sent to a server.

import { getQuestions, DEFAULT_EXAM, DEFAULT_SET } from "./questionService";

const KEY = "designprep-exam-v1";

export function loadExam() {
  if (typeof window === "undefined") return null; // on the server there is no storage
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    if (!saved) return null;

    // Older saves (before CEED/UCEED) were always CEED Set A.
    const examId = saved.examId ?? DEFAULT_EXAM;
    const setId = saved.setId ?? DEFAULT_SET;

    // Ignore saved data that doesn't match its question paper
    // (except on the sign-in screen, where nothing has started yet).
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
    sessionStorage.setItem(KEY, JSON.stringify(exam));
  } catch {
    // Storage can be unavailable (e.g. private mode). The exam still works.
  }
}

export function clearExam() {
  try {
    sessionStorage.removeItem(KEY);
    localStorage.removeItem(KEY); // where earlier versions kept it
  } catch {}
}
