// ─────────────────────────────────────────────────────────────
// The legal pages: /privacy, /terms and /disclaimer.
//
// Each document has an opening and numbered sections. A section has
//   title        – also listed under "Contents"
//   paragraphs   – text; [words](/address) becomes a link
//   items        – a list; { term, text } puts the term in bold
//   after        – paragraphs that follow the list
//
// They describe what the website really does. When that changes (a new
// form, visitor statistics, accounts, another host …), update the text and
// `updated` with it.
// ─────────────────────────────────────────────────────────────

import { SITE } from "./site";

const EMAIL = `[${SITE.contactEmail}](mailto:${SITE.contactEmail})`;

export const PRIVACY = {
  lead: "Privacy",
  rest: "policy.",
  updated: "20 December 2026",
  opening: [
    "This Privacy Policy explains how U/CEED Labs (the “Platform”) handles information about the people who use it. The Platform is an independent educational initiative operated by Priyanshu Chauhan, an individual based in India (the “Operator”, “we”, “us” or “our”).",
    "The Platform is designed to work without user accounts and to process as little personal information as possible. Please read this Policy together with the [Terms of Use](/terms).",
  ],
  sections: [
    {
      title: "Scope",
      paragraphs: [
        "This Policy applies to the U/CEED Labs website and to the messages and feedback you send to us. It does not apply to websites and services operated by others, even where the Platform links to them.",
      ],
    },
    {
      title: "Information we process",
      paragraphs: ["Depending on how you use the Platform, the following information may be processed:"],
      items: [
        {
          term: "Practice session.",
          text: "The name you type at sign-in, the examination and set you choose, the status of each question and the start and end times of your attempt. This information is held only in the current tab of your own browser. It is not transmitted to us. You may enter any name; your real name is not required.",
        },
        {
          term: "Password field.",
          text: "The sign-in screen imitates an examination login. Whatever you type as a password is neither stored nor transmitted. Please do not enter a password that you use elsewhere.",
        },
        {
          term: "Feedback.",
          text: "The answers you choose to submit through our feedback form, which is provided by Google Forms.",
        },
        {
          term: "Correspondence.",
          text: "Your email address and the content of your message, if you write to us by email.",
        },
        {
          term: "Technical information.",
          text: "Like any website, the Platform cannot be delivered without your browser sending standard technical data, such as your IP address, browser type, the page requested and the date and time. Our service providers may record this data in their server logs.",
        },
      ],
    },
    {
      title: "Information we do not collect",
      paragraphs: [
        "We do not ask you to create an account. We do not collect payment details, government identification numbers, examination registration numbers or your drawings, which remain on your own paper. We do not use advertising or visitor-analytics tools, and we do not build profiles of visitors.",
      ],
    },
    {
      title: "How we use information",
      paragraphs: ["We use the information described above only to:"],
      items: [
        "provide the practice session and display your progress to you;",
        "read, investigate and respond to feedback, questions and reports;",
        "identify and correct technical faults and improve the Platform;",
        "keep the Platform secure and prevent its misuse; and",
        "comply with applicable law.",
      ],
      after: [
        "Feedback and correspondence are processed on the basis that you have voluntarily provided them for these purposes. You may withdraw your consent at any time by writing to us.",
      ],
    },
    {
      title: "Cookies and browser storage",
      paragraphs: [
        "The Platform itself does not set cookies. It uses your browser’s session storage to keep a temporary copy of your practice session, so that an attempt is not lost if the browser closes the page unexpectedly. This copy is necessary for the practice session to work. It is erased when you leave the practice page, and by your browser when the tab is closed.",
        "Websites that you open through our links, including Google Forms, may set their own cookies under their own policies.",
      ],
    },
    {
      title: "Service providers and disclosure",
      paragraphs: [
        "We do not sell, rent or trade personal information. Information is handled by the following providers only to the extent needed to operate the Platform:",
      ],
      items: [
        { term: "Vercel", text: "hosts and delivers the website." },
        { term: "Google", text: "provides the feedback form and our email service." },
        { term: "Fontshare", text: "delivers one of the typefaces used on the website directly to your browser, and receives your IP address in doing so." },
      ],
      after: [
        "These providers may process information on servers outside India, under their own terms and privacy policies. We may also disclose information where the law, a court or a competent authority requires it.",
      ],
    },
    {
      title: "Retention",
      paragraphs: [
        "Practice session data is temporary, as described above. Feedback and correspondence are kept only for as long as they are reasonably needed to address the matter raised, to improve the Platform or to meet a legal obligation, after which they are deleted. Server logs are retained by our providers for the periods set out in their policies.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "The website is delivered over an encrypted (HTTPS) connection, and we limit the information we hold. No method of transmission or storage is completely secure, however, and we cannot guarantee absolute security. Please do not include sensitive personal information in feedback or email.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "Many UCEED aspirants are under 18. The Platform can be used for practice without giving us any personal information. If you are under 18, please use the feedback form or write to us only with the consent of your parent or lawful guardian.",
        "If you believe that a child has sent us personal information without such consent, please inform us and we will delete it.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "Subject to applicable law, including the Digital Personal Data Protection Act, 2023 to the extent that it is in force and applies, you may ask us to:",
      ],
      items: [
        "confirm whether we hold personal information about you, and provide a summary of it;",
        "correct, complete or update that information;",
        "erase information that is no longer needed; and",
        "address a grievance about the way your information has been handled.",
      ],
      after: [
        "To make a request, write to us using the details below. We may need to verify that the information relates to you, and we will respond within a reasonable time.",
      ],
    },
    {
      title: "External links",
      paragraphs: [
        "The Platform links to websites operated by others, including the official CEED and UCEED websites, YouTube, Topmate, Telegram, Discord and other social networks. We do not control these websites and are not responsible for their content or privacy practices. We recommend that you read their policies before providing any information.",
      ],
    },
    {
      title: "Changes to this Policy",
      paragraphs: [
        "We may revise this Policy when the Platform or the law changes. The current version is always published on this page, with the date of its last revision shown above.",
      ],
    },
    {
      title: "Contact and grievances",
      paragraphs: [`Questions, requests and grievances concerning privacy may be addressed to Priyanshu Chauhan at ${EMAIL}.`],
    },
  ],
};

export const TERMS = {
  lead: "Terms",
  rest: "of use.",
  updated: "20 December 2026",
  opening: [
    "These Terms of Use (the “Terms”) govern your access to and use of U/CEED Labs (the “Platform”), an independent educational initiative operated by Priyanshu Chauhan, an individual based in India (the “Operator”, “we”, “us” or “our”).",
    "The [Privacy Policy](/privacy) and the [Copyright & Disclaimer](/disclaimer) form part of these Terms.",
  ],
  sections: [
    {
      title: "Acceptance of these Terms",
      paragraphs: ["By accessing or using the Platform, you confirm that you have read, understood and agreed to these Terms. If you do not agree to them, please do not use the Platform."],
    },
    {
      title: "Eligibility",
      paragraphs: [
        "The Platform is intended for students and others preparing for design entrance examinations. If you are under 18, you may use it only with the consent of your parent or lawful guardian, who accepts these Terms on your behalf.",
      ],
    },
    {
      title: "The service",
      paragraphs: [
        "The Platform provides timed practice papers for Part B of the CEED and UCEED examinations in a simulated examination interface, links to previous year question papers and a library of learning resources. These features are currently provided free of charge.",
        "No account is created when you sign in to a practice session. A session exists only in your browser. It ends when you submit it, when the time expires or when you leave the practice page, and it cannot be restored afterwards.",
      ],
    },
    {
      title: "Practice papers and results",
      paragraphs: [
        "Practice sessions are for self-assessment only. Your drawings are not uploaded, evaluated or marked by the Platform. The summary displayed at the end of a session records only which questions you marked as attempted and the time you took. It is not a score, rank or certificate, and has no bearing on any examination or admission process.",
      ],
    },
    {
      title: "Acceptable use",
      paragraphs: ["You agree to use the Platform lawfully and for personal, non-commercial study. In particular, you must not:"],
      items: [
        "copy, sell, republish or distribute the practice papers, interface or other content without prior written permission;",
        "present the Platform or its papers as official, or as connected with any examination authority;",
        "use automated means to extract content from the Platform on a substantial scale;",
        "attempt to disrupt, overload, damage or gain unauthorised access to the Platform or its infrastructure; or",
        "submit unlawful, abusive, misleading or malicious material through the feedback form or by email.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "Subject to these Terms, you are granted a limited, non-exclusive, non-transferable and revocable permission to use the Platform for your own study. All other rights are reserved. Ownership of the content, and the rights of third parties, are described in the [Copyright & Disclaimer](/disclaimer).",
      ],
    },
    {
      title: "Feedback",
      paragraphs: [
        "If you send us suggestions or reports, we may use them to improve the Platform without any obligation or payment to you. We will handle any personal information they contain in accordance with the [Privacy Policy](/privacy).",
      ],
    },
    {
      title: "Third-party services and paid sessions",
      paragraphs: [
        "The Platform links to services operated by others, such as YouTube, Topmate, Telegram, Discord and Google Forms. Your use of those services is governed by their own terms.",
        "One-to-one sessions are separate from the Platform and are booked and paid for on Topmate. Prices, payment, rescheduling, cancellation and refunds are governed by the terms shown there at the time of booking.",
      ],
    },
    {
      title: "Availability and changes to the Platform",
      paragraphs: [
        "We may add, modify, suspend or withdraw any part of the Platform at any time. We do not undertake that it will be available without interruption or that a particular paper, link or feature will remain available.",
      ],
    },
    {
      title: "Disclaimer of warranties",
      paragraphs: [
        "The Platform is provided “as is” and “as available”. To the fullest extent permitted by law, we give no warranty, express or implied, as to its accuracy, completeness, reliability, availability or fitness for a particular purpose, or as to the results that may be obtained from using it.",
      ],
    },
    {
      title: "Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by law, the Operator is not liable for any indirect, incidental or consequential loss, or for any loss of data, practice progress, opportunity, examination result or admission, arising from the use of, or inability to use, the Platform.",
        "Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under applicable law.",
      ],
    },
    {
      title: "Changes to these Terms",
      paragraphs: [
        "We may revise these Terms from time to time. The revised version takes effect when it is published on this page, with the date of revision shown above. By continuing to use the Platform after that date, you accept the revised Terms.",
      ],
    },
    {
      title: "Governing law and severability",
      paragraphs: [
        "These Terms are governed by the laws of India, and any dispute arising from them is subject to the jurisdiction of the competent courts in India.",
        "If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions continue in full effect.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [`Questions about these Terms, and requests for permission, may be sent to ${EMAIL}.`],
    },
  ],
};

export const DISCLAIMER = {
  lead: "Copyright",
  rest: "& disclaimer.",
  updated: "20 December 2026",
  opening: [
    "This notice sets out the ownership of the material on U/CEED Labs (the “Platform”), the use that may be made of it, and the limits of what the Platform offers. The Platform is operated by Priyanshu Chauhan (the “Operator”, “we”, “us” or “our”). This notice forms part of the [Terms of Use](/terms).",
  ],
  sections: [
    {
      title: "Independent initiative",
      paragraphs: [
        "The Platform is an independent educational initiative. It is not affiliated with, associated with, authorised, sponsored or endorsed by the Indian Institute of Technology Bombay, the CEED or UCEED offices, or any other examination authority or examination service provider.",
      ],
    },
    {
      title: "Names, logos and trademarks",
      paragraphs: [
        "CEED and UCEED are the names of examinations conducted by their respective authorities. Their names and logos, and all other third-party names, logos and trademarks that appear on the Platform, including in its illustrations, belong to their respective owners. They are used solely to identify the examinations, papers and services to which they refer, and their use does not imply any association or endorsement.",
      ],
    },
    {
      title: "Copyright in the Platform",
      paragraphs: [
        `© ${SITE.copyrightYear} U/CEED Labs. All rights reserved.`,
        "Except for third-party material, the design, interface, source code, text, illustrations, mascot and original practice questions on the Platform are owned by or licensed to the Operator, and are protected by copyright and other applicable laws.",
      ],
    },
    {
      title: "Permitted use",
      paragraphs: [
        "You may view the Platform and use its practice papers for your own personal and non-commercial study. You may share links to its pages. Any other reproduction, adaptation, distribution, public display or commercial use, including use in paid courses or test series, requires our prior written permission.",
      ],
    },
    {
      title: "Practice questions",
      paragraphs: [
        "The practice papers contain questions prepared for practice, including questions based on or adapted from previous examinations. They are not official papers, and they are not predictions of what may appear in any future examination. Rights in any underlying examination material remain with its owners.",
      ],
    },
    {
      title: "Previous year papers",
      paragraphs: [
        "The question papers and answer keys listed on the [Previous Year Papers](/papers) page are not hosted on the Platform. The links lead to documents published on the official CEED and UCEED websites, and copyright in those documents belongs to the respective authorities. Their availability and content are outside our control.",
      ],
    },
    {
      title: "Third-party resources",
      paragraphs: [
        "Videos, books, articles and websites recommended on the Platform belong to their respective creators and publishers. They are offered as suggestions for further study. We do not control external content and are not responsible for its accuracy, availability or terms of use.",
      ],
    },
    {
      title: "Practice interface",
      paragraphs: [
        "The examination interface on the Platform has been developed independently to provide a comparable practice experience. It is a simulation. The layout, features, instructions, timing, marking and functionality of the actual examination may differ.",
      ],
    },
    {
      title: "Accuracy and official information",
      paragraphs: [
        "We take reasonable care to keep the Platform accurate, but it may contain errors or become outdated. It is not a source of official information. For eligibility, dates, syllabus, examination pattern, marking schemes and instructions, please rely only on the official [CEED](https://www.ceed.iitb.ac.in/) and [UCEED](https://www.uceed.iitb.ac.in/) websites.",
      ],
    },
    {
      title: "No guarantee of results",
      paragraphs: [
        "Use of the Platform does not guarantee any score, rank, qualification or admission. Decisions about your preparation remain your own responsibility.",
      ],
    },
    {
      title: "Reporting a copyright concern",
      paragraphs: [`If you believe that material on the Platform infringes your rights, please write to ${EMAIL} with:`],
      items: [
        "a description of the work concerned and the basis of your rights in it;",
        "the address of the page on which the material appears; and",
        "your name and contact details.",
      ],
      after: ["We will review the report and, where it is justified, correct, credit or remove the material within a reasonable time."],
    },
    {
      title: "Contact",
      paragraphs: [`Requests for permission and other questions about this notice may be sent to ${EMAIL}.`],
    },
  ],
};
