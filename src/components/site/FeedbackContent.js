// Body of the "Feedback" modal, styled like the About page.
// "Share feedback" opens the Google Form (SITE.feedbackFormUrl) in a new tab.

import { FEEDBACK_TEXT, SITE } from "@/data/site";

export default function FeedbackContent() {
  const url = SITE.feedbackFormUrl;
  const [lead, ...rest] = FEEDBACK_TEXT;

  return (
    <div className="px-7 pt-6 pb-8 sm:px-9 sm:pb-9">
      <p className="font-display text-[21px] leading-snug font-bold tracking-[-0.02em]">{lead}</p>
      {rest.map((text) => (
        <p key={text} className="mt-3 text-[16.5px] leading-relaxed text-[#111]/70">
          {text}
        </p>
      ))}

      <div className="mt-8">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#111] py-3 pr-5 pl-7 font-display text-[18px] font-extrabold tracking-[-0.02em] text-white transition-colors hover:bg-[#2b2b2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1]"
          >
            Share feedback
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
          </a>
        ) : (
          <p className="text-[15px] text-[#111]/55">The feedback form link will be added soon.</p>
        )}
      </div>
    </div>
  );
}
