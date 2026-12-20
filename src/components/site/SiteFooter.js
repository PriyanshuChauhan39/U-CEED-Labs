// Site footer, used on every website page (not the exam). It is a sheet of
// paper with rounded bottom corners; scrolling lifts it off a dark panel
// (FooterLetters).
//   withContact – adds the contact invitation on top
//   postman     – the mascot posts a letter on the line above the columns
//   sheet       – the sheet's colour: match the page above it

import Link from "next/link";
import BoilFilters from "@/components/sketch/BoilFilters";
import Action from "./Action";
import FooterLetters from "./FooterLetters";
import Heading from "./Heading";
import Postman from "./Postman";
import { FOCUS, H2, H4, LEAD, SECTION, WRAP } from "./styles";
import { SITE, SOCIALS } from "@/data/site";

const COLUMNS = [
  {
    title: "Practise",
    links: [
      { href: "/practice?start", label: "Start a paper" },
      { href: "/#uceed", label: "UCEED" },
      { href: "/#ceed", label: "CEED" },
      { href: "/papers", label: "Previous year papers" },
      { href: "/resources", label: "Resources" },
    ],
  },
  {
    title: "Follow Priyanshu",
    links: [
      { href: SOCIALS.youtube, label: "YouTube" },
      { href: SOCIALS.instagram, label: "Instagram" },
      { href: SOCIALS.telegram, label: "Telegram" },
      { href: SOCIALS.discord, label: "Discord" },
      { href: SOCIALS.x, label: "X" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/about", label: "About" },
      { href: SOCIALS.topmate, label: "Topmate" },
      { href: SOCIALS.linkedin, label: "LinkedIn" },
      { href: SOCIALS.behance, label: "Behance" },
      { href: `mailto:${SITE.contactEmail}`, label: "Email" },
    ],
  },
];
const LEGAL = [
  { href: SITE.feedbackFormUrl, label: "Feedback" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Copyright & Disclaimer" },
];

export default function SiteFooter({ withContact = false, postman = withContact, sheet = "bg-paper" }) {
  return (
    <footer className="font-body relative bg-ink text-ink">
      <BoilFilters />
      <div className={`relative z-10 overflow-x-clip rounded-b-[28px] sm:rounded-b-[44px] ${sheet}`}>
        {withContact && (
          <section id="contact" className={`${WRAP} ${SECTION} text-center`}>
            <h2 className={H2}>
              <Heading lead="Questions or ideas?" rest="Write to us!" />
            </h2>
            <p className={`${LEAD} mx-auto mt-2 max-w-[44ch]`}>Every message makes the platform more useful for the next student.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Action href={SITE.feedbackFormUrl}>Share feedback</Action>
              <Action href={`mailto:${SITE.contactEmail}`} tone="outline">
                Email us
              </Action>
            </div>
          </section>
        )}

        <div className={`${WRAP} pb-7 ${SECTION}`}>
          <div className="relative grid gap-below border-t border-ink/10 pt-below lg:grid-cols-[1fr_auto] lg:gap-20">
            {postman && <Postman />}
            <div className="max-w-[40ch]">
              <p className={H4}>{SITE.name}</p>
              <p className="mt-3 text-detail leading-[1.5] text-pretty phone:mt-2 text-muted">
                An independent initiative. It is not affiliated with, or endorsed by, IIT Bombay or any official UCEED or CEED examination authority.
              </p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 phone:gap-y-8 sm:grid-cols-3 sm:gap-x-14">
              {COLUMNS.map((column) => (
                <div key={column.title}>
                  <h3 className="text-detail font-bold">{column.title}</h3>
                  <ul className="mt-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <FooterLink {...link} className="py-[5px] text-detail" />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          <div className="mt-14 tablet:mt-10 phone:mt-8 flex flex-col gap-x-8 gap-y-3 border-t border-ink/10 pt-5 text-detail text-muted lg:flex-row lg:items-center lg:justify-between">
            <p className="max-lg:order-last">
              © {SITE.copyrightYear} {SITE.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-5">
              {LEGAL.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} className="py-1" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <FooterLetters />
    </footer>
  );
}

function FooterLink({ href, label, className }) {
  const isWeb = href.startsWith("http");
  const Tag = isWeb || href.startsWith("mailto:") ? "a" : Link;
  return (
    <Tag
      href={href}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-block rounded-sm ${FOCUS} ${className}`}
    >
      <span className="hover-line">{label}</span>
    </Tag>
  );
}
