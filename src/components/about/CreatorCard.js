"use client";

// The creator's own ID card, on the About page. Unlike the students' cards
// it is black and hangs on a lanyard: a woven strap (Lanyard.js) with a metal
// hook that goes through the slot. It swings on hover, and every swing is
// played to its end ("ID cards" in globals.css).
// Name, role, age, photo and links: CREATOR in src/data/site.js.

import { useState } from "react";
import Image from "next/image";
import { LanyardBack, LanyardFront, STAR } from "./Lanyard";
import { CREATOR } from "@/data/site";

const ICONS = {
  YouTube: <path fill="currentColor" fillRule="evenodd" d="M5.5 4.5h13a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-13a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4zM10 8.5v7l6-3.5z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" strokeWidth="1.2" />
    </g>
  ),
  LinkedIn: <path fill="currentColor" fillRule="evenodd" d="M5 2.5h14A2.5 2.5 0 0 1 21.5 5v14a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19V5A2.5 2.5 0 0 1 5 2.5zM6 10v8h2.6v-8zM7.3 5.7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10.5 10v8h2.6v-4.2c0-2.3 2.5-2.2 2.5 0V18h2.6v-4.9c0-3.6-3.7-3.9-5.1-1.9V10z" />,
  X: <path fill="none" stroke="currentColor" strokeWidth="2.6" d="M4 3.5l16 17M20 3.5l-16 17" />,
};

export default function CreatorCard() {
  const [isSwinging, setSwinging] = useState(false);
  return (
    <div
      data-hover=""
      className={`creator-card relative ${isSwinging ? "is-swinging" : ""}`}
      onMouseEnter={() => setSwinging(true)}
      onAnimationEnd={(e) => e.animationName === "lanyard-push" && setSwinging(false)}
    >
      <LanyardBack />
      <div className="creator-face relative isolate -mt-[20px] overflow-hidden rounded-[18px] bg-ink px-4 pt-[30px] pb-4 text-white">
        {/* The slot for the hook */}
        <span aria-hidden="true" className="absolute top-[7.5px] left-1/2 h-[10px] w-[44px] -translate-x-1/2 rounded-full bg-paper" />
        {/* The starburst in the corner */}
        <svg aria-hidden="true" viewBox="-100 -100 200 200" className="creator-star absolute top-[280px] -right-[59px] -z-10 w-[130px] fill-sun">
          <path d={STAR} />
        </svg>

        <div className="flex items-center justify-between">
          {/* Reads upwards along the photo */}
          <p className="-ml-1 rotate-180 text-[54px] leading-[0.92] font-bold tracking-[-0.055em] [writing-mode:vertical-rl]">Creator</p>
          <div className="relative h-[176px] w-[164px] overflow-hidden rounded-[12px]">
            <Image src={CREATOR.photo} alt={CREATOR.name} fill sizes="240px" className="object-cover object-[50%_38%]" />
          </div>
        </div>

        {/* The name tab comes in from the edge of the card, over the photo */}
        <div className="relative -mt-4 -mr-4 ml-[54px] rounded-l-[12px] bg-white py-2 pr-4 pl-3 text-ink">
          <p className="text-[16px] leading-[1.25] font-bold tracking-[-0.025em] whitespace-nowrap">{CREATOR.name}</p>
          <p className="text-[12px] leading-[1.45] text-muted">
            {CREATOR.role}
            {CREATOR.age && `, ${CREATOR.age}`}
          </p>
        </div>

        <ul className="mt-4 space-y-[5px] text-[14px] leading-none font-bold">
          {CREATOR.links.map(({ label, handle, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${handle}`}
                className="inline-flex items-center gap-2 rounded-sm py-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[16px] shrink-0">
                  {ICONS[label]}
                </svg>
                <span className="hover-line">{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <LanyardFront />
    </div>
  );
}
