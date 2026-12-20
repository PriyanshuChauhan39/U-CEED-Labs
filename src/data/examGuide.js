// ─────────────────────────────────────────────────────────────
// The exam day and the questions below the papers on /papers.
//
// Everything here comes from IIT Bombay's two information brochures,
// version 1.0 of 1 October 2026 (linked below as `brochure`). For a new exam
// year, or if IIT Bombay changes something, update it here.
// ─────────────────────────────────────────────────────────────

export const EXAM_DAY = {
  lead: "One exam day,",
  rest: "for both!",
  date: { day: "17", month: "January 2027", weekday: "Sunday", time: "9:00 am to 12 noon" },
  note: "From IIT Bombay's 2027 brochures. Dates can change, so check the official website too.",
  exams: [
    {
      name: "UCEED",
      about: "for B.Des., after Class XII",
      brochure: "https://www.uceed.iitb.ac.in/2027/assets/downloads/docs/UCEED2027_Information_Brochure.pdf#view=FitV",
      facts: [
        ["Part A", "2 hours, 200 marks"],
        ["Part B", "1 hour, 100 marks"],
        ["Admit card", "from 1 January"],
        ["Result", "6 March"],
      ],
    },
    {
      name: "CEED",
      about: "for M.Des., after a degree or diploma",
      brochure: "https://www.ceed.iitb.ac.in/2027/downloads/CEED2027_Brochure.pdf#view=FitV",
      facts: [
        ["Part A", "1 hour, 150 marks"],
        ["Part B", "2 hours, 100 marks"],
        ["Admit card", "from 1 January"],
        ["Result", "3 March"],
      ],
    },
  ],
};

// An answer is a list of sentences or [bold words, sentence].
export const EXAM_FAQS = [
  {
    question: "Who can appear?",
    answer: [
      ["UCEED:", "students of any stream who appeared for Class XII for the first time in 2026 or 2027, born on or after 1 October 2002 (1 October 1997 for SC, ST and PwD). Two attempts at most, in consecutive years."],
      ["CEED:", "anyone with a degree, diploma or postgraduate programme of at least three years after Class XII, completed by July 2027. No age limit, and no limit on attempts!"],
      "The brochures list a few exceptions.",
    ],
  },
  {
    question: "What is in Part A and Part B?",
    answer: [
      ["Part A, on the computer:", "spatial reasoning, observation, logic, language, creativity, and general knowledge of science and society."],
      ["Part B, by hand:", "UCEED has two questions, sketching and design aptitude. CEED has five, on sketching, creativity, form, visual sensitivity and problem identification."],
    ],
  },
  {
    question: "Is there negative marking?",
    answer: [
      "Only in Part A: 1 mark for a wrong multiple select answer, and 0.71 (UCEED) or 0.5 (CEED) for a wrong multiple choice answer. Numerical answers and Part B have none.",
    ],
  },
  {
    question: "How is the result decided?",
    answer: [
      "Part B is checked only if you clear the Part A cut-off.",
      ["UCEED:", "your rank comes from Part A plus Part B marks."],
      ["CEED:", "your score is 25% of your Part A marks plus 75% of your Part B marks."],
    ],
  },
  {
    question: "What do I carry on exam day?",
    answer: [
      "A printed admit card and an original photo ID. Reporting starts at 7:00 am, and nobody is let in after 9:00 am!",
      ["UCEED:", "pencils in shades of black only. Colours and sketch pens are not allowed."],
      ["CEED:", "pens, pencils, sketch pens, colours and a clean drawing board, but no water colours."],
    ],
  },
  {
    question: "Can I still register for 2027?",
    answer: ["No, registration for both exams closed on 6 November 2026. The next one is announced on the official websites."],
  },
];
