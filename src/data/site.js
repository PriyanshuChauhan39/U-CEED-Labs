// ─────────────────────────────────────────────────────────────
// Website information and the About page (/about).
// The legal pages are in src/data/legal.js.
//
// feedbackFormUrl is the Google Form opened by "Share feedback", and by
// "Help" beside the exam.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "U/CEED Labs",
  feedbackFormUrl: "https://forms.gle/YZkNWCvwpQMNfyq58",
  contactEmail: "chauhanpriyanshu48@gmail.com",
  copyrightYear: 2026, // shown in the footer: "© 2026 U/CEED Labs. All rights reserved."
};

// Every public profile, used in the resource library and the footer.
export const SOCIALS = {
  youtube: "https://www.youtube.com/@priyanshuchauhhan",
  youtubeJoin: "https://www.youtube.com/channel/UCXfNr5xDDggIIR25qIm2gqA/join",
  topmate: "https://topmate.io/priyanshu_chauhan33/",
  instagram: "https://www.instagram.com/priyanshuchauhhann/",
  telegram: "https://t.me/+BugLVTekzzvszOTA1",
  discord: "https://discord.gg/4K5eUkS3hc",
  x: "https://x.com/PriyanshuC77637",
  linkedin: "https://www.linkedin.com/in/priyanshu-chauhan-4109a92b8/",
  behance: "https://www.behance.net/priyanschauhan",
};

// The creator: the ID card on the About page. `age` shows once it is filled
// in, e.g. age: 30. `handle` is the text of each link.
export const CREATOR = {
  name: "Priyanshu Chauhan",
  role: "UX/Product Designer",
  age: null,
  photo: "/images/about/creator.jpg",
  links: [
    { label: "YouTube", handle: "@priyanshuchauhhan", href: SOCIALS.youtube },
    { label: "Instagram", handle: "@priyanshuchauhhann", href: SOCIALS.instagram },
    { label: "LinkedIn", handle: "Priyanshu Chauhan", href: SOCIALS.linkedin },
    { label: "X", handle: "@PriyanshuC77637", href: SOCIALS.x },
  ],
};

// Feedback text (About page).
export const FEEDBACK = {
  lead: "Share your",
  rest: "feedback!",
  text: "Found a problem, or have an idea? We'd love to hear from you!",
};

// About page text. `parts` and `result` are the drawn sum in the opening.
export const ABOUT = {
  what: {
    lead: "What is",
    rest: "U/CEED Labs?",
    text: "An independent practice platform",
    more: "where design aspirants sit CEED and UCEED papers in a timed, exam-like setting.",
    parts: ["A Part\u00a0B paper", "A ticking clock", "Your own home"],
    result: "Exam day, before exam day!",
  },
  why: {
    lead: "Why",
    rest: "U/CEED Labs?",
    text: "Solving questions is only half the exam.",
    more: "The other half is the room you sit in, the clock that keeps running and staying calm through both. Most of us never get to practise that part, so U/CEED Labs is a place made for it.",
    parts: [
      { title: "The screen", text: "On exam day, the interface should be the last thing on your mind. Sign in, read the instructions and move between questions here first, until it all feels normal." },
      { title: "The clock", text: "Time feels different when it is counting down. Find out how long an idea, a sketch and a finished answer really take you, and when it is better to move on." },
      { title: "The pressure", text: "Nobody draws their best while nervous. Sit a few full papers from the comfort of your home, and the real one starts to feel like just another practice session!" },
    ],
  },
  whoFor: {
    lead: "Who is it",
    rest: "for?",
    // Invented people, one card each.
    personas: [
      { name: "Ananya Rao", type: "The first timer", age: 23, exam: "CEED", quote: "Hundreds of questions solved, but never one full paper in a single sitting." },
      { name: "Kabir Mehta", type: "The board student", age: 17, exam: "UCEED", quote: "Boards and UCEED in the same year! I need practice that fits into an hour." },
      { name: "Zoya Khan", type: "The clock-shy one", age: 18, exam: "UCEED", quote: "I draw well at home. With a clock running, my hands forget everything!" },
      { name: "Arjun Nair", type: "The overthinker", age: 25, exam: "CEED", quote: "An hour on the first question, then a rush through the other four." },
    ],
  },
  creator: {
    lead: "About",
    rest: "me.",
    text: "Hi! I'm a UX/Product Designer and design educator, guiding design aspirants through online sessions and YouTube.",
    journey: ["Computer Science Engineering", "Master's in Design, NIFT", "Teaching design aspirants", "Creating U/CEED Labs"],
    // Words in [brackets] are highlighted.
    story: {
      title: "Why I made this",
      text: "While teaching, I realised that practising questions is only one part of preparation.",
      more: "Getting comfortable with [the exam environment] and [managing time] matter just as much. So I created a place to practise both, from home!",
    },
  },
};
