// Homepage text. Headlines have two parts: `lead` is set in bold sans,
// `rest` in serif. Durations, question types and marks are NOT here: they
// come from the question papers, so they can never be out of date.

// `last` is the word that gets underlined; words in [brackets] are
// highlighted, and they are the things in the picture. `task` is the question
// on its screen, line by line: CEED Set A, question 1.
export const HERO = {
  lead: "Walk into exam day",
  rest: "like you've been there",
  last: "before!",
  text: "A space built for aspiring designers.",
  more: "Sit down with a [clock], a [screen] and a [blank sheet], and practise timed UCEED and CEED papers until it all feels familiar!",
  task: ["Sketch the whole scene", "from the point of view", "of the pigeon."],
};

export const EXAMS = {
  lead: "Choose your exam.",
  rest: "Every set is a full Part B.",
  about: {
    UCEED: "For undergraduate design admissions",
    CEED: "For postgraduate design admissions",
  },
};

export const SHOWCASE = {
  lead: "Know the screen",
  rest: "before you sit in front of it.",
  // `id` also picks the illustration (components/home/FeatureTabs.js);
  // `label` is the short name on the slider; `points` are the details under
  // the text. {UCEED} and {CEED} become the minutes of each exam.
  features: [
    {
      id: "interface",
      label: "Interface",
      lead: "Realistic",
      rest: "Exam Interface",
      text: "Practise in a computer-based interface designed to mirror the look and feel of the actual examination.",
      points: ["Sign in, read the instructions, then begin", "Save & Next, Mark for Review, Clear Response", "Full-screen mode for fewer distractions"],
    },
    {
      id: "questions",
      label: "Questions",
      lead: "PYQ-Based",
      rest: "Questions",
      text: "Practise with previous-year questions and carefully adapted variations aligned with the actual exam pattern.",
      points: ["Three sets each for UCEED and CEED", "Question type and marks shown every time", "You sketch on paper, as Part B expects"],
    },
    {
      id: "timer",
      label: "Timer",
      lead: "Live",
      rest: "Examination Timer",
      text: "Experience a real-time countdown timer to build your time-management skills under exam-like conditions.",
      points: ["{UCEED} minutes for UCEED, {CEED} for CEED", "Starts when you enter and never pauses", "Submits by itself when time runs out"],
    },
    {
      id: "navigation",
      label: "Navigation",
      lead: "Smart",
      rest: "Question Navigation",
      text: "Track attempted, unattempted and marked-for-review questions with a visual question palette.",
      points: ["Five statuses, told apart at a glance", "Jump to any question in one click", "A full summary before you submit"],
    },
  ],
};

export const SHELVES = {
  lead: "Study material,",
  rest: "sorted and waiting!",
  papers: {
    title: "Previous year papers",
    text: "UCEED and CEED, year by year, with answer keys.",
  },
  library: {
    title: "Resource library",
    text: "Videos, drawing lessons, reading and community.",
  },
};

export const HOME_FAQS = [
  {
    question: "What is U/CEED Labs?",
    answer:
      "An independent online platform where design entrance aspirants can practise timed papers, find previous year papers and explore learning resources.",
  },
  {
    question: "Which examinations are supported?",
    answer: "UCEED and CEED. Both have three practice papers: Set A, Set B and Set C.",
  },
  {
    question: "How do I start practising?",
    answer:
      "Choose an examination on this page, then pick a set. Sign in with any name and any password, read the instructions, and begin. Keep drawing sheets, pencils and an eraser ready, because you answer on paper.",
  },
  {
    question: "Can I download previous year papers?",
    answer:
      "Yes. The Previous year papers page links to the question papers and answer keys of UCEED and CEED from 2022 to 2026. Each opens as a PDF from the official examination website.",
  },
  {
    question: "Is it free?",
    answer: "Yes! The practice platform is free to use. One-to-one sessions on Topmate are separate and paid.",
  },
  {
    question: "Is this an official examination website?",
    answer:
      "No. U/CEED Labs is an independent initiative. It is not affiliated with or endorsed by IIT Bombay or any official examination authority, and the real interface may differ.",
  },
  {
    question: "How do I share feedback or get help?",
    answer: "Use the feedback form or write to us by email. Both are at the bottom of this page.",
  },
];
