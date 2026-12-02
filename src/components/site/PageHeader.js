// Header for the website's text pages (About, Disclaimer, Privacy).
// The "‹ U/CEED Labs" wordmark is the back button:
//   About page        → back to practice ("/")
//   Disclaimer/Privacy → back to About ("/about")

import Link from "next/link";

export default function PageHeader({ backHref = "/", backLabel = "Back to practice" }) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center px-5 sm:px-8">
        <Link
          href={backHref}
          aria-label={`${backLabel} — U/CEED Labs`}
          title={backLabel}
          className="group -ml-1.5 inline-flex items-center gap-1 rounded-full py-1.5 pr-3 pl-1 transition-colors hover:bg-[#111]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1]"
        >
          <ChevronLeft />
          <span className="font-display text-[20px] font-extrabold tracking-[-0.04em]">U/CEED Labs</span>
        </Link>
      </div>
    </header>
  );
}

function ChevronLeft() {
  return (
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
      className="transition-transform duration-300 group-hover:-translate-x-0.5"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
