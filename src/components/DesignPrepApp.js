"use client";

// ─────────────────────────────────────────────────────────────
// DesignPrepApp — the "brain" of the app.
//
// It holds the whole exam in ONE state object (see lib/examState.js),
// saves it to the browser after every change (so refresh is safe),
// runs the timer, and decides which screen to show:
//   welcome → instructions → exam → submitted
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useExamTimer } from "@/hooks/useExamTimer";
import { useFullScreen } from "@/hooks/useFullScreen";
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
} from "@/lib/examState";
import { loadExam, saveExam, clearExam } from "@/lib/examStorage";
import ExamCubicle from "@/components/layout/ExamCubicle";
import MobileShell from "@/components/layout/MobileShell";
import FullScreenShell from "@/components/layout/FullScreenShell";
import WelcomeScreen from "@/components/screens/WelcomeScreen";
import InstructionsScreen from "@/components/screens/InstructionsScreen";
import ExamScreen from "@/components/screens/ExamScreen";
import CompletionScreen from "@/components/screens/CompletionScreen";

export default function DesignPrepApp() {
  const isDesktop = useIsDesktop();
  const fullScreen = useFullScreen();

  // Restore a saved exam (after a refresh), or start fresh.
  const [exam, setExam] = useState(() => loadExam() ?? createExam());

  // The paper and settings for the examination + set chosen at sign-in.
  const questions = getQuestions(exam.examId ?? undefined, exam.setId ?? undefined);
  const examConfig = getExamConfig(exam.examId ?? undefined);
  const paperLabel = `${examConfig.name} · Set ${exam.setId ?? "A"}`; // e.g. "UCEED · Set B"
  // Instructions opened from inside the exam (timer keeps running).
  const [isReadingInstructions, setIsReadingInstructions] = useState(false);

  // Save after every change.
  useEffect(() => {
    saveExam(exam);
  }, [exam]);

  const secondsLeft = useExamTimer({
    deadline: exam.phase === "exam" ? exam.deadline : null,
    totalSeconds: examConfig.durationMinutes * 60,
    onExpire: () => {
      setIsReadingInstructions(false);
      fullScreen.exit(); // the summary screen is shown in the normal view
      setExam((e) => (e.phase === "exam" ? submitExam(e, Date.now(), { timedOut: true }) : e));
    },
  });

  function goHome() {
    clearExam();
    setExam(createExam());
  }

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
        initialExamId={exam.examId ?? ""}
        initialSetId={exam.setId ?? ""}
        onSignIn={(details) => setExam((e) => signIn(e, details))}
      />
    );
  }

  // "@container" lets components adapt to the space *they* have
  // (the monitor, or a phone), not the whole browser window.
  const app = (
    <main className="cbt-font @container flex h-full flex-1 flex-col bg-white text-zinc-900">
      {content}
    </main>
  );

  // On the server we don't know the screen size yet, so render nothing
  // for that first instant instead of showing the wrong layout.
  if (isDesktop === null) return null;
  // Full-screen mode (exam only): no cubicle, the interface fills the screen.
  if (fullScreen.isFullScreen && exam.phase === "exam") {
    return <FullScreenShell>{app}</FullScreenShell>;
  }
  return isDesktop ? <ExamCubicle>{app}</ExamCubicle> : <MobileShell>{app}</MobileShell>;
}
