"use client";

// ChoosePaper — the first step of a practice: which examination, which set.
// The sets unlock once an examination is picked, and clicking a picked
// option again clears it. Chilka, the mascot, comes out from behind the picked
// card, in a new way every time, and has something to say about it (SAYS).
// "Appear for the exam" then opens the getting-ready screen and sign-in.
//
//   initial   { examId, setId } to start with (either may be empty)
//   onAppear  called with the chosen { examId, setId }

import { useEffect, useRef, useState } from "react";
import AppearButton from "./AppearButton";
import Peek from "./Peek";
import Tick from "./Tick";
import { CeedLogo, UceedLogo } from "@/components/home/ExamLogos";
import Heading from "@/components/site/Heading";
import SiteHeader from "@/components/site/SiteHeader";
import SmoothScroll from "@/components/site/SmoothScroll";
import { FOCUS, H1, H4 } from "@/components/site/styles";
import Handwriting from "@/components/sketch/Handwriting";
import LiveGrid from "@/components/sketch/LiveGrid";
import Sketch from "@/components/sketch/Sketch";
import { EXAM_TYPES, PAPER_SETS } from "@/data/exam";
import { getQuestions } from "@/lib/questionService";

const CARDS = [
  { exam: EXAM_TYPES.UCEED, side: "left", box: "bg-lilac", logo: <UceedLogo className="w-full max-w-[230px]" /> },
  { exam: EXAM_TYPES.CEED, side: "right", box: "bg-sun", logo: <CeedLogo className="h-full" /> },
];

// What Chilka says: UCEED leads to a bachelor's degree, CEED to a master's.
const SAYS = {
  UCEED: ["Oh, bachelors!", "Same age as me!"],
  CEED: ["Oh, masters!", "You are older than me!"],
  ready: ["All the best!"],
};

export default function ChoosePaper({ initial, onAppear }) {
  const [examId, setExamId] = useState(initial?.examId ?? "");
  const [setId, setSetId] = useState(initial?.setId ?? "");
  const [cheer, setCheer] = useState(0); // how often the button was unlocked
  const [isHiding, setHiding] = useState(true); // Chilka, as the page opens
  // How often each card was picked: every time Chilka arrives differently
  const [visits, setVisits] = useState({ UCEED: -1, CEED: -1, ...(examId && { [examId]: 0 }) });
  const finish = useRef(null);
  const ready = Boolean(examId && setId);

  // With an examination already chosen, Chilka still waits a moment.
  useEffect(() => {
    const timer = setTimeout(() => setHiding(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // A set belongs to its examination: switching or clearing the examination
  // clears the set too, so it has to be chosen again.
  function toggleExam(id) {
    if (examId !== id) setVisits((v) => ({ ...v, [id]: v[id] + 1 }));
    setExamId(examId === id ? "" : id);
    setSetId("");
    setHiding(false);
  }

  // The last choice unlocks the button: celebrate it once, and make sure it
  // is in view on small screens. Swapping one set for another stays quiet.
  function toggleSet(id) {
    if (!setId) {
      setCheer((n) => n + 1);
      finish.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    setSetId(setId === id ? "" : id);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (ready) onAppear({ examId, setId });
  }

  return (
    <div className="font-body relative isolate flex min-h-dvh flex-col overflow-x-clip bg-paper text-ink">
      <LiveGrid page fade={false} />
      <SmoothScroll />
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[760px] flex-1 flex-col justify-center px-8 pt-12 pb-14 tablet:max-w-[calc(500px+2*var(--spacing-gutter))] tablet:px-gutter phone:pt-8 phone:pb-10 sm:[@media(max-height:860px)]:pt-6 sm:[@media(max-height:860px)]:pb-1">
        <h1 data-quiet className={`${H1} mx-auto w-fit text-center`}>
          <Heading lead="Choose your paper," rest="then take a seat!" />
        </h1>

        {/* Below 1200px the title is one line wide, right above Chilka: more room */}
        <form data-quiet onSubmit={handleSubmit} className="mt-[72px] tablet:mt-14 phone:mt-11 sm:[@media(max-height:860px)]:mt-12 min-[75rem]:mt-12 min-[75rem]:[@media(max-height:860px)]:mt-8">
          <fieldset>
            <legend className={`${H4} mx-auto mb-4 phone:mb-2.5`}>Which examination?</legend>
            <div className="grid grid-cols-2 gap-4 tablet:gap-3 phone:gap-2.5">
              {CARDS.map(({ exam, side, box, logo }) => (
                <div key={exam.id} className={`peek-card relative isolate grid ${examId === exam.id ? "z-10" : ""}`}>
                  <Peek
                    exam={exam.id}
                    visit={isHiding ? -1 : visits[exam.id]}
                    side={side}
                    mood={examId !== exam.id ? "" : ready ? "cheer" : "hold"}
                    says={ready ? SAYS.ready : SAYS[exam.id]}
                  />
                  <button
                    type="button"
                    aria-pressed={examId === exam.id}
                    onClick={() => toggleExam(exam.id)}
                    className={`relative z-[1] flex flex-col items-center rounded-[22px] border-2 px-6 pt-10 pb-6 text-center transition-colors duration-300 tablet:px-4 tablet:pt-8 tablet:pb-5 phone:rounded-[18px] phone:px-3 phone:pt-9 phone:pb-4 ${box} ${FOCUS} ${
                      examId === exam.id ? "border-ink" : "border-transparent hover:border-ink/35"
                    }`}
                  >
                    <Tick on={examId === exam.id} className="absolute top-4 left-4 size-[20px] tablet:size-[17px] phone:top-3 phone:left-3 phone:size-[15px]" />
                    <span className="sr-only">{exam.name}, </span>
                    <Sketch boil={false} className="h-[104px] w-full tablet:h-[72px] phone:h-[52px] min-[76rem]:[@media(max-height:860px)]:h-[80px]">
                      <span className="grid h-full place-items-center">{logo}</span>
                    </Sketch>
                    <span className="mt-6 text-detail leading-[1.5] tablet:mt-4 phone:mt-3">
                      <span className="inline-block">{exam.durationMinutes} minutes,</span> <span className="inline-block">{getQuestions(exam.id).length} questions</span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8 phone:mt-6 sm:[@media(max-height:860px)]:mt-6">
            <legend className={`${H4} mx-auto mb-4 phone:mb-2.5 transition-opacity duration-300 ${examId ? "" : "opacity-50"}`}>Which set?</legend>
            <div className="mx-auto grid max-w-[360px] grid-cols-3 gap-2 tablet:max-w-[300px] phone:max-w-[270px]">
              {PAPER_SETS.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={!examId}
                  aria-pressed={setId === s}
                  onClick={() => toggleSet(s)}
                  className={`grid h-11 place-items-center rounded-full border text-detail tablet:h-cta-sm font-bold transition-colors duration-300 ${FOCUS} ${
                    setId === s ? "border-ink bg-ink text-white" : "border-ink/40 bg-paper enabled:hover:border-ink disabled:cursor-not-allowed disabled:border-ink/15 disabled:text-ink/45"
                  }`}
                >
                  <span className="label">Set {s}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div ref={finish} className="mt-16 scroll-mb-5 text-center tablet:mt-11 phone:mt-9 sm:[@media(max-height:860px)]:mt-12">
            <AppearButton ready={ready} cheer={cheer} />
            <div aria-live="polite" className="mt-4 flex h-9 items-center justify-center text-detail phone:mt-2.5">
              {ready ? (
                <>
                  <span className="sr-only">
                    All set! {EXAM_TYPES[examId].name}, Set {setId}.
                  </span>
                  <span key={cheer} aria-hidden="true" className="is-drawn" style={{ "--d": "650ms", "--step": "55ms" }}>
                    <Handwriting size="var(--hand)">all set!</Handwriting>
                  </span>
                </>
              ) : (
                <p className="text-muted">{examId ? "Select a set to continue." : "Select an examination to continue."}</p>
              )}
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
