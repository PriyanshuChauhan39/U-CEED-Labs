// "Help", beside the exam: asks what is wrong and leads to the Google Form
// (SITE.feedbackFormUrl), which opens in a new tab so the exam stays open.
//   secondsLeft   only while the exam is running

import Action from "@/components/site/Action";
import { SITE } from "@/data/site";
import { formatClock } from "@/lib/formatTime";
import Dialog from "./Dialog";
import { ReadyToFix } from "./DialogScenes";

export default function HelpDialog({ secondsLeft, onClose }) {
  const isRunning = secondsLeft !== undefined;
  return (
    <Dialog
      ground="bg-lilac"
      label="Help"
      aside={isRunning && `${formatClock(secondsLeft)} left`}
      scene={<ReadyToFix />}
      lead="Need help?"
      rest="Tell us what went wrong!"
      text={`Is a question unclear, or is something not working? Report any issue through our Google Form. It opens in a new tab${
        isRunning ? ", and your timer keeps running!" : "."
      }`}
      onClose={onClose}
    >
      <Action className="w-full" href={SITE.feedbackFormUrl} onClick={onClose}>
        Open Google Form
      </Action>
      <Action className="w-full" chevron="none" tone="outline" onClick={onClose}>
        {isRunning ? "Back to the exam" : "Close"}
      </Action>
    </Dialog>
  );
}
