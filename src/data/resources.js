// ─────────────────────────────────────────────────────────────
// The resource library (/resources).
//
// Each resource:
//   title, text  – shown on the card
//   tag          – the category, under the title
//   meta         – small detail, e.g. "Video, 8 min"
//   cta          – "Watch", "Explore", "Read"…
//   href         – the real link
//   tone         – colour of the field: sun, lilac, lime, pink
//   art          – its drawing, by name (components/resources/art.js)
//   thumbnail    – "" for now. Add an image path later
//                  (e.g. "/images/home/sketch-humans.jpg") and it
//                  replaces the drawing.
// ─────────────────────────────────────────────────────────────

import { SOCIALS } from "./site";

const video = (id) => `https://www.youtube.com/watch?v=${id}`;

export const LEARN = {
  id: "learn",
  heading: "Learn & Explore",
  feature: {
    title: "The 2027 preparation guide for CEED, UCEED and NID",
    text: "Start here. How the exams differ, what to study first, and how to plan the months you have.",
    tag: "Strategy",
    meta: "Video, 8 min",
    cta: "Watch",
    href: video("laGg760L6oU"),
    tone: "sun",
    art: "flag",
    thumbnail: "",
  },
  items: [
    {
      title: "A last 30 days strategy for CEED and UCEED",
      text: "What to revise, what to drop and how to use mock papers in the final month.",
      tag: "Strategy",
      meta: "Video, 9 min",
      cta: "Watch",
      href: video("dn19sUuDJxA"),
      tone: "lime",
      art: "calendar",
      thumbnail: "",
    },
    {
      title: "Managing your time in Part B",
      text: "How to split the clock between sketching, ideation and finishing.",
      tag: "Part B",
      meta: "Video, 9 min",
      cta: "Watch",
      href: video("8fRg39Rqn14"),
      tone: "lilac",
      art: "hourglass",
      thumbnail: "",
    },
    {
      title: "CEED 2026 numerical questions, solved",
      text: "Practical explanations for every NAT question in Part A.",
      tag: "Solutions",
      meta: "Video, 24 min",
      cta: "Watch",
      href: video("PcyjDfY_bYw"),
      ceedYear: 2026, // shows that year's CEED logo
      tone: "pink",
      art: "numbers",
      thumbnail: "",
    },
    {
      title: "CEED Part B practice question, solved",
      text: "One question worked through from reading it to the finished sheet.",
      tag: "Solutions",
      meta: "Video, 36 min",
      cta: "Watch",
      href: video("pTU1inrgb4E"),
      tone: "lilac",
      art: "solved",
      thumbnail: "",
    },
    {
      title: "How to write a story for Part B",
      text: "Turning a prompt into a short story that holds together.",
      tag: "Part B",
      meta: "Video, 11 min",
      cta: "Watch",
      href: video("DEoUpAg_sRY"),
      tone: "pink",
      art: "story",
      thumbnail: "",
    },
    {
      title: "The stationery list",
      text: "What to keep on your desk for practice and for exam day.",
      tag: "Preparation",
      meta: "Video, 14 min",
      cta: "Watch",
      href: video("ZSBgwmwNLLE"),
      tone: "sun",
      art: "kit",
      thumbnail: "",
    },
  ],
  reading: [
    {
      title: "The Design of Everyday Things",
      text: "Don Norman's classic on why good objects explain themselves.",
      meta: "Book",
      cta: "View book",
      href: "https://amzn.in/d/0c56paRj",
      tag: "Book",
      tone: "sun",
      art: "teapot",
      thumbnail: "",
    },
    {
      title: "Interaction Design Foundation",
      text: "Clear articles on UX and interaction design, from basics to practice.",
      meta: "Articles",
      cta: "Read",
      href: "https://ixdf.org/blog",
      tag: "Articles",
      tone: "pink",
      art: "button",
      thumbnail: "",
    },
    {
      title: "Nielsen Norman Group",
      text: "Research-backed writing on how people actually use design.",
      meta: "Articles",
      cta: "Read",
      href: "https://www.nngroup.com/articles/",
      tag: "Articles",
      tone: "lilac",
      art: "lens",
      thumbnail: "",
    },
  ],
};

export const SKETCHING = {
  id: "sketching",
  heading: "Sketching & Drawing",
  items: [
    {
      title: "How to sketch for Part B",
      text: "Line, confidence and speed, shown on real exam-style scenes.",
      tag: "Drawing",
      meta: "Video, 18 min",
      cta: "Watch",
      href: video("uqRG4wRz-Ak"),
      tone: "lime",
      art: "pencil",
      thumbnail: "",
    },
    {
      title: "What is going wrong in your human figures",
      text: "A critique of common mistakes, and drills that fix them.",
      tag: "Critique",
      meta: "Video, 21 min",
      cta: "Watch",
      href: video("x11hv_hm0-k"),
      tone: "pink",
      art: "figure",
      thumbnail: "",
    },
    {
      title: "Sketch humans like this",
      text: "A quick method for people who look alive, not stiff.",
      tag: "Drawing",
      meta: "Video, 5 min",
      cta: "Watch",
      href: video("FOTNxqziX4c"),
      tone: "lilac",
      art: "people",
      thumbnail: "",
    },
    {
      title: "Perspective drawing for beginners",
      text: "One and two point perspective from the ground up. By Brad's Art School.",
      tag: "Perspective",
      meta: "Video, 10 min",
      cta: "Watch",
      href: video("qq8SO9tMI8k"),
      tone: "lime",
      art: "perspective",
      thumbnail: "",
    },
    {
      title: "Sketch like a product designer",
      text: "Building objects from simple volumes and clean line weight. By Jimmy Design.",
      tag: "Product",
      meta: "Video, 7 min",
      cta: "Watch",
      href: video("iVy0qGqmKFU"),
      tone: "sun",
      art: "lamp",
      thumbnail: "",
    },
    {
      title: "Exercises for 3D visualisation",
      text: "Short warm-ups that train you to turn forms in your head. By Shoo Rayner.",
      tag: "Visualisation",
      meta: "Video, 11 min",
      cta: "Watch",
      href: video("Zbi6ZwzQZVo"),
      tone: "lime",
      art: "cube",
      thumbnail: "",
    },
  ],
};

export const MENTORSHIP = {
  id: "mentorship",
  heading: "Mentorship & Guidance",
  text: "Priyanshu Chauhan is a UX/product designer and design educator with a master's from NIFT. Book one-to-one time on Topmate.",
  profile: SOCIALS.topmate,
  sessions: [
    {
      title: "1:1 guidance session",
      icon: "call",
      text: "Exams, colleges, portfolio and design careers, talked through for your situation.",
      meta: ["60 min", "video call"],
      href: "https://topmate.io/priyanshu_chauhan33/2429114",
    },
    {
      title: "Sketch review and personal feedback",
      icon: "review",
      text: "Bring your sketches and leave with specific things to work on.",
      meta: ["90 min", "video call"],
      href: "https://topmate.io/priyanshu_chauhan33/2429113",
    },
    {
      title: "Ask a question",
      icon: "question",
      text: "Send one doubt by message and get a direct answer.",
      meta: ["Priority", "message"],
      href: SOCIALS.topmate,
    },
  ],
};

// These are Priyanshu's own accounts. U/CEED Labs has none, so never write
// "follow U/CEED Labs".
export const FOLLOW = {
  id: "follow",
  heading: "Learn with Priyanshu,",
  rest: "beyond the papers.",
  text: "The creator of U/CEED Labs shares exam tips, sketching lessons and a community for aspirants on these personal channels.",
  // sticker: a name from src/components/stickers/Sticker.js
  channels: [
    { title: "YouTube", sticker: "youtube", text: "Solved papers, sketching lessons and honest advice", href: SOCIALS.youtube },
    { title: "Instagram", sticker: "instagram", text: "Short tips and sketches", href: SOCIALS.instagram },
    { title: "Telegram", sticker: "telegram", text: "Group chat for aspirants", href: SOCIALS.telegram },
    { title: "Discord", sticker: "discord", text: "Community server", href: SOCIALS.discord },
    { title: "LinkedIn", sticker: "linkedin", text: "Design and career notes", href: SOCIALS.linkedin },
    { title: "Behance", sticker: "behance", text: "Design projects", href: SOCIALS.behance },
    { title: "X", sticker: "x", text: "Quick updates", href: SOCIALS.x },
  ],
};
