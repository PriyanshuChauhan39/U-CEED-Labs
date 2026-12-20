"use client";

// The feature slider: the mascot at work on the left, the feature on the
// right. Each feature stays until its mascot has finished (SECONDS). Then it
// fades out, drawing and text together, before the next one comes in. A click
// (or the arrow keys) picks one and playing goes on from there.
// The waiting is itself an animation on the drawing (.scene-play in
// globals.css), so time and mascot always stop and go on together: while off
// screen, for example. It does not play while someone is using the keyboard
// in it, nor with "reduce motion".

import { useEffect, useRef, useState } from "react";
import Heading from "@/components/site/Heading";
import Sketch from "@/components/sketch/Sketch";
import { ExamScreen, QuestionTrail, QuestionTwist, RunningClock } from "@/components/sketch/featureArt";
import { H3 } from "@/components/site/styles";

const ART = { interface: ExamScreen, questions: QuestionTwist, timer: RunningClock, navigation: QuestionTrail };

// These two are drawn low in their frame: lifted to the middle of the text.
const LIFT = { timer: "-4%", navigation: "-6.5%" };

// How long each feature stays. These belong to the movements in globals.css
// ("The feature slider"): change one, check the other. Navigation rests for
// about three seconds on "attempted!".
const SECONDS = { interface: 6.9, questions: 8, timer: 7.3, navigation: 10 };
const LEAVE_MS = 320; // fading out, same as .feature in globals.css

export default function FeatureTabs({ features }) {
  // active: the chosen tab. shown: the feature on screen, which follows once
  // the old one has faded out. `turn` grows with every change, so picking the
  // active tab again also plays it anew.
  const [{ active, shown, turn, isLeaving }, setState] = useState({ active: 0, shown: 0, turn: 0, isLeaving: false });
  const [byKeyboard, setByKeyboard] = useState(false);
  const tabs = useRef([]);

  const go = (next) => setState((s) => ({ ...s, active: (next + features.length) % features.length, isLeaving: true }));

  useEffect(() => {
    if (!isLeaving) return;
    const timer = setTimeout(() => setState((s) => ({ active: s.active, shown: s.active, turn: s.turn + 1, isLeaving: false })), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [isLeaving]);

  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + features.length) % features.length;
    go(next);
    tabs.current[next].focus();
  }

  return (
    <div
      onFocus={(e) => setByKeyboard(e.target.matches(":focus-visible"))}
      onBlur={() => setByKeyboard(false)}
    >
      <div role="tablist" data-quiet aria-label="What you get" onKeyDown={onKeyDown} className="relative mx-auto mt-below grid max-w-[540px] grid-cols-4 rounded-full tablet:max-w-[440px] bg-[#242424] p-1">
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-8px)/4)] rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${active * 100}%)` }}
        />
        {features.map((f, i) => (
          <button
            key={f.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${f.id}`}
            aria-selected={i === active}
            aria-controls={`view-${f.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => go(i)}
            className={`relative h-11 rounded-full text-detail font-bold tablet:h-10 phone:h-9 phone:text-tag whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              i === active ? "text-ink" : "text-white/75 hover:text-white"
            }`}
          >
            <span className="label">{f.label}</span>
          </button>
        ))}
      </div>

      {/* All features share one frame, so switching never moves the page */}
      <div className="mt-16 grid text-left tablet:mt-12 phone:mt-9">
        {features.map((f, i) => (
          <Feature key={f.id} feature={f} isShown={i === shown} isLeaving={isLeaving} turn={turn} plays={!byKeyboard} onDone={() => !isLeaving && go(active + 1)} />
        ))}
      </div>
    </div>
  );
}

// Words like "exam-like" stay on one line.
const keepHyphens = (text) =>
  text.split(/(\S+-\S+)/).map((part, n) => (n % 2 ? <span key={n} className="whitespace-nowrap">{part}</span> : part));

function Feature({ feature: f, isShown, isLeaving, turn, plays, onDone }) {
  const Drawing = ART[f.id];
  return (
    <div
      role="tabpanel"
      id={`view-${f.id}`}
      aria-labelledby={`tab-${f.id}`}
      className={`feature grid items-center gap-x-20 gap-y-10 [grid-area:1/1] tablet:gap-x-12 phone:gap-y-7 lg:grid-cols-2 ${isShown ? "" : "invisible"} ${isShown && isLeaving ? "is-leaving" : ""}`}
    >
      {/* Drawing and text are the same width and about the same height */}
      <div className="mx-auto aspect-[560/345] w-full max-w-[480px] tablet:max-w-[380px] phone:max-w-[270px]" style={{ translate: `0 ${LIFT[f.id] ?? 0}` }}>
        {isShown && (
          <Sketch key={turn} boil={false}>
            <div
              className={plays ? "scene-play" : ""}
              style={{ "--scene": `${SECONDS[f.id]}s` }}
              onAnimationEnd={(e) => e.animationName === "scene-play" && onDone()}
            >
              <Drawing />
            </div>
          </Sketch>
        )}
      </div>

      {/* A new key on every switch lets the text rise in again */}
      <div key={isShown ? turn : "waiting"} data-quiet className="mx-auto w-full max-w-[480px] tablet:max-w-[380px]">
        <h3 className={`${H3} rise`}>
          <Heading lead={f.lead} rest={f.rest} />
        </h3>
        <p className="rise mt-4 text-opening leading-[1.6] text-pretty phone:mt-3 text-white/85" style={{ "--d": "90ms" }}>
          {keepHyphens(f.text)}
        </p>
        {/* Each detail is ticked off with the exam's "Attempted" marker */}
        <ul className="rise mt-7 space-y-4 text-opening leading-[1.5] tablet:mt-5 tablet:space-y-3 phone:space-y-2.5" style={{ "--d": "180ms" }}>
          {f.points.map((point) => (
            <li key={point} className="flex gap-3.5 phone:gap-2.5">
              <svg viewBox="-9 -9 18 18" aria-hidden="true" className="mt-[0.22em] size-[1em] shrink-0 fill-lime">
                <path d="M0-8.5L7.5-2.6V8H-7.5V-2.6z" />
              </svg>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
