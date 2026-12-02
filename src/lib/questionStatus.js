// The five statuses a question can have, plus small helpers.

export const STATUS = {
  NOT_VISITED: "notVisited",
  NOT_ATTEMPTED: "notAttempted",
  ATTEMPTED: "attempted",
  MARKED: "marked",
  ATTEMPTED_MARKED: "attemptedMarked",
};

// Order and wording used by the legends.
export const STATUS_LEGEND = [
  { status: STATUS.NOT_VISITED, label: "Not Visited", description: "You have not opened this question yet." },
  { status: STATUS.NOT_ATTEMPTED, label: "Not Attempted", description: "You opened the question but have not attempted it." },
  { status: STATUS.ATTEMPTED, label: "Attempted", description: "You attempted the question on paper and clicked Save & Next." },
  { status: STATUS.MARKED, label: "Marked for Review", description: "Not attempted, but marked to look at again." },
  { status: STATUS.ATTEMPTED_MARKED, label: "Attempted & Marked for Review", description: "Attempted, and marked to look at again." },
];

export const isAttempted = (s) => s === STATUS.ATTEMPTED || s === STATUS.ATTEMPTED_MARKED;
export const isMarked = (s) => s === STATUS.MARKED || s === STATUS.ATTEMPTED_MARKED;

/** Counts how many questions have each status. */
export function countStatuses(statuses) {
  const counts = Object.fromEntries(Object.values(STATUS).map((s) => [s, 0]));
  statuses.forEach((s) => (counts[s] += 1));
  return counts;
}

/** The three numbers shown in the submit dialog and summary. */
export function summarise(statuses) {
  const attempted = statuses.filter(isAttempted).length;
  return {
    total: statuses.length,
    attempted,
    notAttempted: statuses.length - attempted,
    markedForReview: statuses.filter(isMarked).length,
  };
}
