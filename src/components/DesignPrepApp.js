"use client";

// ─────────────────────────────────────────────────────────────
// DesignPrepApp — the "brain" of the app.
//
// It holds the whole exam in ONE state object (see lib/examState.js),
// runs the timer, and decides which screen to show:
//   welcome → instructions → exam → submitted
// Leaving the page, in any way, resets everything; during the exam the
// student is warned first (see hooks/useExitGuard.js).
// Before all that come two website-style steps (`step`, not saved):
//   choose a paper → getting ready
// ─────────────────────────────────────────────────────────────

import { useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useExamTimer } from "@/hooks/useExamTimer";
import { useFullScreen } from "@/hooks/useFullScreen";
import { useExitGuard } from "@/hooks/useExitGuard";
import { getQuestions, getExamConfig } from "@/lib/questionService";
import {
  createExam,
  signIn,
  backToSignIn,
  displayName,
  startExam,
  goToQuestion,
  saveAndNext,
  markForReviewAndNext,
  clearResponse,
  submitExam,
  choosePaper,
} from "@/lib/examState";
import { loadExam, saveExam, clearExam } from "@/lib/examStorage";
import { readEntry, clearEntry } from "@/lib/entry";
import ExamCubicle from "@/components/layout/ExamCubicle";
import MobileShell from "@/components/layout/MobileShell";
import FullScreenShell from "@/components/layout/FullScreenShell";
import WelcomeScreen from "@/components/screens/WelcomeScreen";
import InstructionsScreen from "@/components/screens/InstructionsScreen";
import ExamScreen from "@/components/screens/ExamScreen";
import CompletionScreen from "@/components/screens/CompletionScreen";
import HelpDialog from "@/components/exam/HelpDialog";
import LeaveDialog from "@/components/exam/LeaveDialog";
import ChoosePaper from "@/components/start/ChoosePaper";
import GetReady from "@/components/getready/GetReady";

export default function DesignPrepApp() {
  const router = useRouter();
  const isDesktop = useIsDesktop();
  const fullScreen = useFullScreen();

  // Restore an exam the browser interrupted (see examStorage.js), or start fresh.
  const [exam, setExam] = useState(() => loadExam() ?? createExam());

  // The paper and settings for the examination + set chosen at sign-in.
  const questions = getQuestions(exam.examId ?? undefined, exam.setId ?? undefined);
  const examConfig = getExamConfig(exam.examId ?? undefined);
  const paperLabel = `${examConfig.name} · Set ${exam.setId ?? "A"}`; // e.g. "UCEED · Set B"
  // Instructions opened from inside the exam (timer keeps running).
  const [isReadingInstructions, setIsReadingInstructions] = useState(false);

  // The "your exam is over" warning.
  const [isLeaving, setIsLeaving] = useState(false);
  const [isHelping, setIsHelping] = useState(false); // the Help pop-up

  // The steps before sign-in: { name: "choose" | "ready" | "lift", paper },
  // or null once the exam itself is on screen.
  const [step, setStep] = useState(null);
  const [visit, setVisit] = useState(0); // how often this page was opened

  // Save after every change.
  useEffect(() => {
    saveExam(exam);
  }, [exam]);

  function reset() {
    clearExam();
    setExam(createExam());
    setIsReadingInstructions(false);
    setIsLeaving(false);
    setIsHelping(false);
  }

  // Arriving at this page: look at the address to see which button was used.
  // (Runs each time the page is shown, including when coming back to it.
  // "Layout" = before it is painted.)
  // Going to another page of the website: start over next time. (In
  // `npm run dev` this also runs once on load, so there a crashed exam is
  // not restored.)
  useLayoutEffect(() => {
    const entry = readEntry();
    // The address lives outside React, so an effect is the right place to read it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStep(entry && { name: entry.setId ? "ready" : "choose", paper: entry });
    setVisit((n) => n + 1);
    return reset;
  }, []);

  useExitGuard({
    active: exam.phase === "exam",
    onBack: () => {
      setIsHelping(false);
      setIsLeaving(true);
    },
    onLeave: () => {
      if (exam.phase !== "submitted") reset(); // a finished summary may be refreshed
    },
  });

  const secondsLeft = useExamTimer({
    deadline: exam.phase === "exam" ? exam.deadline : null,
    totalSeconds: examConfig.durationMinutes * 60,
    onExpire: () => {
      setIsReadingInstructions(false);
      fullScreen.exit(); // the summary screen is shown in the normal view
      setExam((e) => (e.phase === "exam" ? submitExam(e, Date.now(), { timedOut: true }) : e));
    },
  });

  // The reset itself happens as this page is left (above).
  function goHome() {
    fullScreen.exit();
    router.replace("/");
  }

  const askHome = () => (exam.phase === "exam" ? setIsLeaving(true) : goHome());

  // ── Which screen to show ──
  let content;
  if (exam.phase === "instructions") {
    content = (
      <InstructionsScreen
        questionCount={questions.length}
        durationMinutes={examConfig.durationMinutes}
        onBack={() => setExam((e) => backToSignIn(e))}
        onNext={() => setExam((e) => startExam(e, Date.now()))}
      />
    );
  } else if (exam.phase === "exam" && isReadingInstructions) {
    content = (
      <InstructionsScreen
        questionCount={questions.length}
        durationMinutes={examConfig.durationMinutes}
        duringExam
        secondsLeft={secondsLeft}
        onBack={() => setIsReadingInstructions(false)}
      />
    );
  } else if (exam.phase === "exam") {
    content = (
      <ExamScreen
        exam={exam}
        candidateName={displayName(exam)}
        examName={examConfig.name}
        paperLabel={paperLabel}
        questions={questions}
        secondsLeft={secondsLeft}
        onOpenInstructions={() => setIsReadingInstructions(true)}
        isFullScreen={fullScreen.isFullScreen}
        onToggleFullScreen={fullScreen.isFullScreen ? fullScreen.exit : fullScreen.enter}
        onSelectQuestion={(i) => setExam((e) => goToQuestion(e, i))}
        onSaveNext={() => setExam((e) => saveAndNext(e))}
        onMarkNext={() => setExam((e) => markForReviewAndNext(e))}
        onClearResponse={() => setExam((e) => clearResponse(e))}
        onSubmit={() => {
          fullScreen.exit(); // the summary screen is shown in the normal view
          setExam((e) => submitExam(e, Date.now()));
        }}
      />
    );
  } else if (exam.phase === "submitted") {
    content = (
      <CompletionScreen
        exam={exam}
        candidateName={displayName(exam)}
        paperLabel={paperLabel}
        onHome={goHome}
      />
    );
  } else {
    content = (
      <WelcomeScreen
        initialName={exam.candidateName}
        examName={examConfig.name}
        summary={`${paperLabel} · ${questions.length} Questions · ${examConfig.durationMinutes} Minutes`}
        onSignIn={(details) => setExam((e) => signIn(e, details))}
      />
    );
  }

  // "@container" lets components adapt to the space *they* have
  // (the monitor, or a phone), not the whole browser window.
  const app = (
    <main inert={step !== null} className="cbt-font @container flex h-full flex-1 flex-col bg-white text-zinc-900">
      {content}
    </main>
  );

  const leaveDialog = isLeaving && exam.phase === "exam" && (
    <LeaveDialog paperLabel={paperLabel} secondsLeft={secondsLeft} onStay={() => setIsLeaving(false)} onLeave={goHome} />
  );

  // On the server we don't know the screen size yet, so render nothing
  // for that first instant instead of showing the wrong layout.
  if (isDesktop === null) return null;
  // Full-screen mode (exam only): no cubicle, the interface fills the screen.
  if (fullScreen.isFullScreen && exam.phase === "exam") {
    return (
      <>
        <FullScreenShell>{app}</FullScreenShell>
        {leaveDialog}
      </>
    );
  }

  // Nothing chosen yet (someone typed /practice): also start by choosing.
  const isChoosing = step ? step.name !== "lift" : exam.phase === "welcome" && !exam.examId;
  const isGettingReady = step?.name === "ready" || step?.name === "lift";
  return (
    <>
      {isChoosing ? (
        <div inert={isGettingReady}>
          <ChoosePaper
            key={visit} // every visit starts from its own address, also after going back
            initial={step?.paper}
            onAppear={(paper) => setStep({ name: "ready", paper })}
          />
        </div>
      ) : isDesktop ? (
        <ExamCubicle onHelp={() => setIsHelping(true)} onHome={askHome}>{app}</ExamCubicle>
      ) : (
        <MobileShell onHelp={() => setIsHelping(true)} onHome={askHome}>{app}</MobileShell>
      )}
      {leaveDialog}
      {isHelping && <HelpDialog secondsLeft={exam.phase === "exam" ? secondsLeft : undefined} onClose={() => setIsHelping(false)} />}
      {/* Covers everything, then lifts to show sign-in. */}
      {isGettingReady && (
        <GetReady
          paper={{
            paper: `${step.paper.examId} Set ${step.paper.setId}`,
            count: getQuestions(step.paper.examId, step.paper.setId).length,
            minutes: getExamConfig(step.paper.examId).durationMinutes,
          }}
          onStart={() => {
            clearEntry();
            window.scrollTo(0, 0);
            setExam(choosePaper(step.paper));
            setStep({ name: "lift", paper: step.paper });
          }}
          onBack={() => setStep({ name: "choose", paper: step.paper })}
          onDone={() => setStep(null)}
        />
      )}
    </>
  );
}
