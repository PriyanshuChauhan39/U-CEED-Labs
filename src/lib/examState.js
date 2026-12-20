// ─────────────────────────────────────────────────────────────
// Exam state — every change to the exam goes through one of these
// small functions. Each takes the current exam and returns a NEW
// exam object (it never edits the old one). That makes the rules
// easy to read in one place.
//
// The exam object looks like:
// {
//   phase: "welcome" | "instructions" | "exam" | "submitted",
//   candidateName: "Asha",      // typed on the sign-in screen
//   examId: "CEED",             // chosen before sign-in (CEED / UCEED)
//   setId: "A",                 // chosen paper set (A / B / C)
//   currentIndex: 0,            // which question is on screen (0 = Q1)
//   statuses: ["notVisited", …] // one per question (see questionStatus.js)
//   startedAt, deadline, submittedAt: clock times in milliseconds
//   timedOut: false
// }
// ─────────────────────────────────────────────────────────────

import { STATUS, isAttempted } from "./questionStatus";
import { getQuestions, getExamConfig } from "./questionService";

export function createExam() {
  return {
    phase: "welcome",
    candidateName: "",
    examId: null,
    setId: null,
    currentIndex: 0,
    statuses: [],
    startedAt: null,
    deadline: null,
    submittedAt: null,
    timedOut: false,
  };
}

/**
 * Sign In: remember the name (any name works), prepare one status per
 * question of the chosen paper, and show the instructions.
 */
export function signIn(exam, { name }) {
  const questionCount = getQuestions(exam.examId, exam.setId).length;
  return {
    ...exam,
    candidateName: name.trim(),
    currentIndex: 0,
    statuses: Array(questionCount).fill(STATUS.NOT_VISITED),
    phase: "instructions",
  };
}

/** "Previous" on the instructions page goes back to sign-in (name is kept). */
export function backToSignIn(exam) {
  return { ...exam, phase: "welcome" };
}

/** The name to display, with a fallback for older saved exams. */
export function displayName(exam) {
  return exam.candidateName || "Candidate";
}

/** Enter the exam: the clock (120 min for CEED, 60 for UCEED) starts now. */
export function startExam(exam, now) {
  const { durationMinutes } = getExamConfig(exam.examId);
  const statuses = exam.statuses.map(() => STATUS.NOT_VISITED);
  statuses[0] = STATUS.NOT_ATTEMPTED; // Q1 is opened straight away
  return {
    ...exam,
    phase: "exam",
    currentIndex: 0,
    statuses,
    startedAt: now,
    deadline: now + durationMinutes * 60 * 1000,
    submittedAt: null,
    timedOut: false,
  };
}

/** Open a question. A question opened for the first time becomes "Not Attempted". */
export function goToQuestion(exam, index) {
  if (index < 0 || index >= exam.statuses.length) return exam;
  const statuses = [...exam.statuses];
  if (statuses[index] === STATUS.NOT_VISITED) statuses[index] = STATUS.NOT_ATTEMPTED;
  return { ...exam, currentIndex: index, statuses };
}

// Small helper: give the current question a new status.
function setCurrentStatus(exam, status) {
  const statuses = [...exam.statuses];
  statuses[exam.currentIndex] = status;
  return { ...exam, statuses };
}

// Move to the next question; after the last one it wraps back to Q1.
function goToNext(exam) {
  return goToQuestion(exam, (exam.currentIndex + 1) % exam.statuses.length);
}

/** Save & Next → the current question becomes "Attempted". */
export function saveAndNext(exam) {
  return goToNext(setCurrentStatus(exam, STATUS.ATTEMPTED));
}

/**
 * Mark for Review & Next →
 *   already attempted → "Attempted & Marked for Review"
 *   otherwise         → "Marked for Review"
 */
export function markForReviewAndNext(exam) {
  const current = exam.statuses[exam.currentIndex];
  const status = isAttempted(current) ? STATUS.ATTEMPTED_MARKED : STATUS.MARKED;
  return goToNext(setCurrentStatus(exam, status));
}

/** Clear Response → the current question goes back to "Not Attempted" (stays on it). */
export function clearResponse(exam) {
  return setCurrentStatus(exam, STATUS.NOT_ATTEMPTED);
}

export function submitExam(exam, now, { timedOut = false } = {}) {
  return {
    ...exam,
    phase: "submitted",
    timedOut,
    submittedAt: timedOut ? exam.deadline : now,
  };
}

/** "Appear for the exam": a fresh exam with this paper, waiting at sign-in. */
export function choosePaper({ examId, setId }) {
  return { ...createExam(), examId, setId };
}
