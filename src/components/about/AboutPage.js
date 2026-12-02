"use client";

// ─────────────────────────────────────────────────────────────
// The About page (/about) — white, minimal and content-first.
// Big tight headings (Bricolage Grotesque), readable body (DM Sans),
// one blue accent, no divider lines (except between FAQs), subtle fade-in,
// and flat buttons (no shadows). No eyebrow labels above headings.
// All wording comes from src/data/site.js.
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import HeroDoodles from "./HeroDoodles";
import FeedbackDoodles from "./FeedbackDoodles";
import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { ABOUT, CREATOR, FAQS, FEEDBACK_TEXT, SITE } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="font-body min-h-dvh bg-white text-[#111]">
      <PageHeader />
      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Intro />
        <Why />
        <WhoFor />
        <Creator />
        <Faqs />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ─── Shared bits ─── */

const H2 = "font-display text-[34px] leading-none font-extrabold tracking-[-0.04em] sm:text-[44px]";

// Simple filled button: black, fully rounded, white text and a white
// chevron (same chevron as the "‹ U/CEED Labs" back button, pointing forward).
// external: true → opens in a new tab (used for the Google Form).
// variant: "filled" (black, white text) or "outline" (black outline, black text).
function PrimaryButton({ href, external = false, variant = "filled", children }) {
  const Tag = external ? "a" : Link;
  const look =
    variant === "outline"
      ? "border-2 border-[#111] text-[#111] hover:bg-[#111] hover:text-white"
      : "border-2 border-[#111] bg-[#111] text-white hover:border-[#2b2b2b] hover:bg-[#2b2b2b]";
  return (
    <Tag
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-1.5 rounded-full py-2.5 pr-5 pl-7 font-display text-[18px] font-extrabold tracking-[-0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1] ${look}`}
    >
      {children}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <path d="M9 18l6-6-6-6" />
      </svg>
    </Tag>
  );
}

/* ─── What is U/CEED Labs? ─── */
function Intro() {
  return (
    // Centred hero with floating line-art stationery around it.
    <section className="relative py-20 text-center sm:py-28">
      <HeroDoodles />
      <div className="relative mx-auto max-w-2xl">
        <h1 className="rise font-display text-[44px] leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-[72px]">
          {ABOUT.what.heading}
        </h1>
        <div className="mt-8 space-y-4 text-[18px] leading-relaxed text-[#111]/75">
          {ABOUT.what.paragraphs.map((p, i) => (
            <p key={p} className="rise" style={{ "--d": `${120 + i * 80}ms` }}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Why U/CEED Labs? ─── */
function Why() {
  return (
    <section className="grid gap-6 py-16 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
      <Reveal as="h2" className={H2}>
        {ABOUT.why.heading}
      </Reveal>
      <div className="space-y-4 text-[17px] leading-relaxed text-[#111]/75">
        {ABOUT.why.paragraphs.map((p, i) => (
          <Reveal as="p" key={p} delay={80 + i * 70} className={i === 0 ? "text-[20px] leading-snug font-medium text-[#111]" : ""}>
            {p}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── Who is it for? ─── */
function WhoFor() {
  return (
    <section className="py-16 sm:py-20">
      <Reveal as="h2" className={H2}>
        {ABOUT.whoFor.heading}
      </Reveal>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2">
        {ABOUT.whoFor.items.map((item, i) => (
          <Reveal as="li" key={item} delay={i * 70} className="flex gap-5 rounded-2xl bg-[#f6f6f3] p-6 sm:p-7">
            <span className="font-display text-[15px] font-extrabold text-[#2b7cc1]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[17px] leading-snug font-medium">{item}</span>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ─── About the Creator ─── */
function Creator() {
  return (
    <section className="py-16 sm:py-20">
      <Reveal as="h2" className={H2}>
        {ABOUT.creator.heading}
      </Reveal>

      <div className="mt-10 grid gap-10 md:grid-cols-[280px_1fr] md:gap-14">
        <Reveal delay={80}>
          <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl bg-[#f3f3f3]">
            <Image
              src={CREATOR.photo}
              alt={`Photo of ${CREATOR.name}`}
              fill
              sizes="(min-width: 768px) 280px, 80vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <p className="font-display mt-4 text-center text-[22px] font-extrabold tracking-[-0.03em]">{CREATOR.name}</p>
          <div className="mt-3 flex flex-nowrap justify-center gap-2">
            {CREATOR.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#111]/15 px-3.5 py-1.5 text-[13.5px] font-medium transition-colors hover:border-[#111] hover:bg-[#111] hover:text-white"
              >
                <SocialIcon name={link.label} />
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="space-y-4 text-[17px] leading-relaxed text-[#111]/75">
          {ABOUT.creator.paragraphs.map((p, i) => (
            <Reveal
              as="p"
              key={p}
              delay={120 + i * 70}
              className={i === 0 ? "font-display text-[22px] leading-snug font-bold tracking-[-0.02em] text-[#111]" : ""}
            >
              {p}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ name }) {
  const common = { width: 15, height: 15, viewBox: "0 0 24 24", "aria-hidden": true };
  if (name === "LinkedIn")
    return (
      <svg {...common} fill="currentColor">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
      </svg>
    );
  if (name === "YouTube")
    return (
      <svg {...common} fill="currentColor">
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.4 3.1z" />
      </svg>
    );
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

/* ─── FAQs — smooth accordion ─── */
function Faqs() {
  return (
    <section className="py-16 sm:py-20">
      <Reveal as="h2" className={H2}>
        Frequently asked questions
      </Reveal>
      <div className="mt-8 divide-y divide-[#111]/10">
        {FAQS.map((faq, i) => (
          <FaqItem key={faq.question} faq={faq} id={`faq-${i}`} />
        ))}
      </div>
    </section>
  );
}

// The answer grows from 0 to its natural height (grid 0fr → 1fr) while
// fading in, and the + turns into × — all on the same smooth curve.
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function FaqItem({ faq, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b7cc1]"
        >
          <span className="font-display text-[19px] leading-snug font-bold tracking-[-0.02em] sm:text-[22px]">
            {faq.question}
          </span>
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center text-[28px] leading-none font-light transition-[rotate,color] duration-500 ${
              open ? "rotate-45 text-[#111]" : "text-[#111]/70 group-hover:text-[#2b7cc1]"
            }`}
            style={{ transitionTimingFunction: EASE }}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={`${id}-answer`}
        role="region"
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        style={{ transitionTimingFunction: EASE }}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pb-6 text-[16.5px] leading-relaxed text-[#111]/70">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Closing: share your feedback (2 CTAs) ─── */
function Closing() {
  const [lead, ...rest] = FEEDBACK_TEXT;
  return (
    <section className="relative py-20 text-center sm:py-28">
      <FeedbackDoodles />
      <Reveal
        as="h2"
        className="font-display relative mx-auto max-w-2xl text-[34px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[48px]"
      >
        Share your feedback
      </Reveal>
      <div className="relative mx-auto mt-6 max-w-xl">
        <Reveal as="p" delay={80} className="font-display text-[21px] leading-snug font-bold tracking-[-0.02em]">
          {lead}
        </Reveal>
        {rest.map((p, i) => (
          <Reveal as="p" key={p} delay={150 + i * 70} className="mt-3 text-[17px] leading-relaxed text-[#111]/70">
            {p}
          </Reveal>
        ))}
      </div>
      <Reveal delay={240} className="relative mt-9 flex flex-wrap justify-center gap-3">
        {SITE.feedbackFormUrl && (
          <PrimaryButton href={SITE.feedbackFormUrl} external>
            Share feedback
          </PrimaryButton>
        )}
        <PrimaryButton href="/" variant="outline">
          Start practising
        </PrimaryButton>
      </Reveal>
    </section>
  );
}
