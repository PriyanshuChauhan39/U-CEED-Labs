// Screen 3 — the examination interface.
// Layout: dark top bar · question column (left) · sidebar (right).
// This screen only displays the exam and reports clicks upward;
// the real state lives in DesignPrepApp.

import { useState } from "react";
import ExamTopBar from "@/components/exam/ExamTopBar";
import QuestionPanel from "@/components/exam/QuestionPanel";
import ActionBar from "@/components/exam/ActionBar";
import ExamSidebar from "@/components/exam/ExamSidebar";
import SubmitDialog from "@/components/exam/SubmitDialog";
import { summarise } from "@/lib/questionStatus";

export default function ExamScreen({
  exam,
  candidateName,
  examName,
  paperLabel,
  questions,
  secondsLeft,
  onOpenInstructions,
  isFullScreen,
  onToggleFullScreen,
  onSelectQuestion,
  onSaveNext,
  onMarkNext,
  onClearResponse,
  onSubmit,
}) {
  const [isConfirming, setIsConfirming] = useState(false);
  const question = questions[exam.currentIndex];

  return (
    <div className="relative flex min-h-0 flex-1 flex-col bg-white">
      <ExamTopBar
        examName={examName}
        onOpenInstructions={onOpenInstructions}
        isFullScreen={isFullScreen}
        onToggleFullScreen={onToggleFullScreen}
      />

      <div className="flex min-h-0 flex-1 flex-col @3xl:flex-row">
        <div className="flex min-h-0 flex-1 flex-col">
          <QuestionPanel
            question={question}
            statuses={exam.statuses}
            secondsLeft={secondsLeft}
          />
          <ActionBar
            isFirst={exam.currentIndex === 0}
            onPrevious={() => onSelectQuestion(exam.currentIndex - 1)}
            onMarkNext={onMarkNext}
            onClearResponse={onClearResponse}
            onSaveNext={onSaveNext}
            onSubmit={() => setIsConfirming(true)}
          />
        </div>

        <ExamSidebar
          candidateName={candidateName}
          paperLabel={paperLabel}
          statuses={exam.statuses}
          currentIndex={exam.currentIndex}
          onSelect={onSelectQuestion}
          onSubmit={() => setIsConfirming(true)}
        />
      </div>

      {isConfirming && (
        <SubmitDialog
          summary={summarise(exam.statuses)}
          onCancel={() => setIsConfirming(false)}
          onConfirm={onSubmit}
        />
      )}
    </div>
  );
}
