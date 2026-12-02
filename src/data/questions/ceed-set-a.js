// ─────────────────────────────────────────────────────────────
// CEED · Set A — 5 Part B questions (20 marks each).
// Source: "CEED Mock" PDF supplied by the project owner
// (wording kept as provided; PDF line breaks re-joined).
//
// Each question has:
//   number         – 1 to 5
//   type           – the question type shown on screen, e.g. "Sketching"
//   marks          – marks for the question
//   negativeMarks  – negative marks (0 for Part B)
//   content        – the question, as a list of blocks, in order:
//       { type: "paragraph", text: "…" }
//       { type: "subheading", text: "Evaluation Criteria:" }
//       { type: "list", items: ["…", "…"] }              (bullets)
//       { type: "list", ordered: true, items: ["…"] }    (1, 2, 3…)
//       { type: "image", src: "/images/questions/…", alt: "…" }
// ─────────────────────────────────────────────────────────────

export const ceedSetA = [
  {
    number: 1,
    type: "Sketching",
    marks: 20,
    negativeMarks: 0,
    content: [
      {
        type: "paragraph",
        text: "On a rainy Sunday morning, nine-year-old Anu and her grandfather are sitting on the balcony of their flat. He is holding a steaming cup of tea and she is folding a paper boat. A gust of wind snatches the boat from her hand and carries it over the railing. A pigeon sitting on the railing is startled and flaps its wings. Anu jumps up to grab the boat, and her grandfather laughs.",
      },
      {
        type: "paragraph",
        text: "Sketch the whole scene from the point of view of the pigeon.",
      },
      { type: "subheading", text: "Additional Instructions:" },
      {
        type: "list",
        items: [
          "Use only black/HB-series pencils",
          "Do not use other colours",
          "Draw only in the given space",
        ],
      },
      { type: "subheading", text: "Evaluation Criteria:" },
      {
        type: "list",
        items: [
          "Character and Expressions",
          "Proportion and Composition",
          "Quality of Sketching",
          "Environment and Props",
        ],
      },
    ],
  },
  {
    number: 2,
    type: "Creativity",
    marks: 20,
    negativeMarks: 0,
    content: [
      {
        type: "paragraph",
        text: "Imagine that a human shadow has a mind of its own and can behave independently of the person. With this scenario, illustrate the following interactions inside the given boxes in the answer booklet, in this order:",
      },
      {
        type: "list",
        ordered: true,
        items: ["Shadow-human", "Shadow-animal", "Shadow-environment", "Shadow-object"],
      },
      {
        type: "paragraph",
        text: "Use only BLACK pencil/pen. Draw only within the boundaries of the boxes. Write the titles below the boxes, in the space provided.",
      },
      { type: "subheading", text: "Evaluation criteria:" },
      {
        type: "list",
        items: [
          "Uniqueness: Ability to create unusual images",
          "Diversity: Variation between each created image",
          "Clarity: Effective use of visual elements and titles",
          "Fun: Ability to use humour and surprise in the images and titles",
        ],
      },
    ],
  },
  {
    number: 3,
    type: "Visual sensitivity",
    marks: 20,
    negativeMarks: 0,
    content: [
      {
        type: "paragraph",
        text: "A new railway station is being redesigned to serve travellers from many parts of India, many of whom cannot read English or Hindi easily. Create four icons to communicate the following areas to passengers:",
      },
      {
        type: "list",
        items: ["Drinking water", "Ladies' waiting room", "Porter / luggage trolley", "First aid"],
      },
      {
        type: "paragraph",
        text: "All icons should be clear and visible, and have a consistent visual language. Draw the icons in the FOUR squares provided in the answer booklet. Icons should only have visuals. DO NOT use text. Only BLACK & WHITE colours should be used for the icons.",
      },
      { type: "subheading", text: "Evaluation criteria:" },
      {
        type: "list",
        items: [
          "Consistency of visual language",
          "Thematic appropriateness",
          "Effective communication",
          "Composition, clarity and neatness",
        ],
      },
    ],
  },
  {
    number: 4,
    type: "Form sensitivity",
    marks: 20,
    negativeMarks: 0,
    content: [
      {
        type: "paragraph",
        text: "Conceptualise and render a usable table lamp that is inspired by a spiral, for a bedroom. The spiral may be modified by cutting, adding, subtracting, deforming and repeating. However, the essence of the spiral should be retained.",
      },
      { type: "subheading", text: "Evaluation criteria:" },
      {
        type: "list",
        items: [
          "Uniqueness of the form",
          "Form-function relevance and relationship",
          "Detailing",
          "Rendering quality",
        ],
      },
    ],
  },
  {
    number: 5,
    type: "Problem identification",
    marks: 20,
    negativeMarks: 0,
    content: [
      {
        type: "paragraph",
        text: "Sunita is an anganwadi (village health) worker in a village in Bihar. During the monsoon, she visits 15 homes a day on a bicycle. She carries a register, a weighing scale, vaccine boxes, packets of nutrition supplements, and a mobile phone for uploading data. Some of the lanes are muddy and flooded, and there is no electricity for hours.",
      },
      {
        type: "paragraph",
        text: "Imagine her day and identify FOUR distinct problems that she might face, which may need design solutions.",
      },
      {
        type: "paragraph",
        text: "Write the FOUR problem statements starting with the words \"How can we…\" for the given context, in the space provided on the answer booklet. (2 x 4 = 8 marks)",
      },
      {
        type: "paragraph",
        text: "For your reference, an example of \"How can we…\" from another context: How can we make science learning enjoyable for primary school children?",
      },
      {
        type: "paragraph",
        text: "Select any ONE of the four identified problem statements. Draw TWO potential design solutions for the selected problem statement in the boxes provided on the answer booklet. Write a short title for each solution in the space provided inside the box. (6 x 2 = 12 marks)",
      },
      { type: "subheading", text: "Evaluation criteria:" },
      {
        type: "list",
        items: [
          "Variety and uniqueness of the problems",
          "Relevance of the problems",
          "Practical feasibility of the design solutions",
          "Clarity in communication",
        ],
      },
    ],
  },
];
