// ─────────────────────────────────────────────────────────────
// Website information: the top-right menu, the About page (/about)
// and the Feedback modal.
//
// feedbackFormUrl is the Google Form opened by "Share feedback".
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "U/CEED Labs",
  feedbackFormUrl: "https://forms.gle/YZkNWCvwpQMNfyq58",
  contactEmail: "chauhanpriyanshu48@gmail.com",
  copyrightYear: 2026, // shown in the footer: "© 2026 U/CEED Labs. All rights reserved."
};

// Frequently asked questions (About page).
export const FAQS = [
  {
    question: "Is U/CEED Labs free to use?",
    answer: "Yes, U/CEED Labs is currently free to access and use.",
  },
  {
    question: "Is this the official CEED or UCEED examination website?",
    answer:
      "No. U/CEED Labs is an independent educational initiative and is not affiliated with or endorsed by IIT Bombay or any examination authority.",
  },
  {
    question: "Will the actual examination interface look exactly like U/CEED Labs?",
    answer:
      "Not necessarily. The platform is designed to provide a familiar examination-like experience, but the actual examination interface, layout and instructions may differ.",
  },
  {
    question: "Are the questions from previous CEED and UCEED examinations?",
    answer:
      "The platform may include practice questions inspired by design entrance examination patterns. Refer to the individual question or paper details to understand its source.",
  },
  {
    question: "How can I report a problem or suggest an improvement?",
    answer:
      "You can use the Feedback option in the website menu to share suggestions, report technical issues or tell us about your experience.",
  },
];

// The creator, shown on the About page.
export const CREATOR = {
  name: "Priyanshu Chauhan",
  photo: "/images/about/creator.jpg",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshu-chauhan-4109a92b8/" },
    { label: "YouTube", href: "https://www.youtube.com/@priyanshuchauhhan" },
    { label: "Email", href: "mailto:chauhanpriyanshu48@gmail.com" },
  ],
};

// Feedback modal text.
export const FEEDBACK_TEXT = [
  "Your feedback helps us improve the platform and make it more useful for design entrance aspirants.",
  "Whether you've encountered a technical issue, have a suggestion or simply want to share your experience, we'd love to hear from you.",
];

// About page text (wording as supplied by the project owner).
export const ABOUT = {
  what: {
    heading: "What is U/CEED Labs?",
    paragraphs: [
      "U/CEED Labs is an independent online practice platform created for students preparing for CEED (Common Entrance Examination for Design) and UCEED (Undergraduate Common Entrance Examination for Design).",
      "The platform provides students with an opportunity to practise design entrance examination questions in a timed, examination-like environment from the comfort of their homes.",
    ],
  },
  why: {
    heading: "Why U/CEED Labs?",
    paragraphs: [
      "Preparing for a design entrance examination is not just about solving questions. It is also about understanding the examination environment, managing time effectively and becoming comfortable with solving questions under time constraints.",
      "U/CEED Labs aims to bridge this gap by providing a dedicated space where students can practise through simulated examination sessions.",
      "The goal is to make exam preparation more accessible and help students become more comfortable with the examination experience.",
    ],
  },
  whoFor: {
    heading: "Who is it for?",
    items: [
      "Students preparing for CEED.",
      "Students preparing for UCEED.",
      "Design entrance examination aspirants who want to practise under timed conditions.",
      "Students who want to improve their time management and examination readiness.",
    ],
  },
  creator: {
    heading: "About me",
    paragraphs: [
      "Hi! I'm a UX/Product Designer and design educator with a background in Computer Science Engineering and a Master's in Design from NIFT.",
      "Over the years, I've been teaching and guiding design entrance aspirants through online sessions and educational content on YouTube.",
      "While interacting with students, I realised that practising questions is only one part of preparation. Getting comfortable with the examination environment and managing time effectively are equally important.",
      "That's what inspired me to create U/CEED Labs: a platform that gives students a convenient way to experience timed examination practice from home.",
    ],
  },
  disclaimer: {
    heading: "Copyright & Disclaimer",
    parts: [
      {
        title: "Independent Educational Initiative",
        paragraphs: [
          "U/CEED Labs is an independent educational practice platform. It is not affiliated with, associated with, sponsored by or endorsed by IIT Bombay, CEED, UCEED or any examination authority.",
        ],
      },
      {
        title: "Trademarks and Ownership",
        paragraphs: [
          "CEED and UCEED are examination names associated with their respective institutions and authorities. All third-party names, trademarks, logos and materials belong to their respective owners.",
        ],
      },
      {
        title: "Practice Interface",
        paragraphs: [
          "The interface on U/CEED Labs has been independently developed to provide an examination-like practice experience. It may differ from the actual examination interface, including its layout, features, instructions and functionality.",
        ],
      },
      {
        title: "Questions and Educational Use",
        paragraphs: [
          "The questions available on this platform are intended for educational and practice purposes only. They should not be considered official examination questions, predictions or guarantees of what may appear in future examinations.",
        ],
      },
      {
        title: "No Guarantee",
        paragraphs: [
          "U/CEED Labs does not guarantee that practising on this platform will result in any particular examination outcome or that the practice environment will be identical to the actual examination.",
          "Students are advised to refer to the official CEED and UCEED websites for the latest examination information, guidelines and instructions.",
        ],
      },
    ],
  },
  privacy: {
    heading: "Privacy Policy",
    parts: [
      {
        title: "Information We Collect",
        paragraphs: [
          "U/CEED Labs is designed to be accessible without requiring users to create an account. We do not ask students to provide personal information merely to practise on the platform.",
          "If users voluntarily submit information through the feedback form, that information may be collected for the purpose of responding to feedback and improving the platform.",
        ],
      },
      {
        title: "How Information Is Used",
        paragraphs: ["Information submitted through feedback may be used to:"],
        items: [
          "Understand user suggestions and concerns.",
          "Identify and resolve technical issues.",
          "Improve the platform and its features.",
          "Respond to user queries where contact details are provided.",
        ],
      },
      {
        title: "Cookies and Analytics",
        paragraphs: [
          "If analytics or cookies are used on the platform, they may help us understand general website usage and improve the user experience. Any such tools should be disclosed here along with the information they collect.",
        ],
      },
      {
        title: "Sharing of Information",
        paragraphs: [
          "Personal information submitted through feedback will not be sold. Any sharing with third-party services, such as Google Forms, should be limited to what is necessary to operate the feedback process.",
        ],
      },
      {
        title: "External Links",
        paragraphs: [
          "The platform may link to external websites. We are not responsible for the privacy practices or content of those websites.",
        ],
      },
      {
        title: "Policy Updates",
        paragraphs: [
          "This Privacy Policy may be updated as the platform evolves. Any changes will be reflected on this page.",
        ],
      },
      { title: "Contact", contact: true },
    ],
  },
};
