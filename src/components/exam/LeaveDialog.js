// The warning shown when a student tries to leave a running exam (Home or
// the browser's Back button). The clock keeps running on it. Escape means
// "stay".

import Action from "@/components/site/Action";
import { formatClock } from "@/lib/formatTime";
import Dialog from "./Dialog";
import { WorriedByClock } from "./DialogScenes";

export default function LeaveDialog({ paperLabel, secondsLeft, onStay, onLeave }) {
  return (
    <Dialog
      role="alertdialog"
      ground="bg-sun"
      label={paperLabel}
      aside={`${formatClock(secondsLeft)} left`}
      scene={<WorriedByClock secondsLeft={secondsLeft} />}
      lead="Leave now,"
      rest="and your exam is over!"
      text="The timer and your progress will be erased, and you cannot come back to this attempt. Next time you choose a paper and sign in again."
      onClose={onStay}
    >
      <Action className="w-full" chevron="none" onClick={onStay}>
        Stay in the exam
      </Action>
      <Action className="w-full" chevron="none" tone="outline" onClick={onLeave}>
        End exam and leave
      </Action>
    </Dialog>
  );
}
