// Screen 4 — shown after the exam is submitted (by the student or by the timer).

import Button from "@/components/ui/Button";
import PortalBand from "@/components/ui/PortalBand";
import { STATUS } from "@/lib/questionStatus";
import { summarise } from "@/lib/questionStatus";
import { formatDuration } from "@/lib/formatTime";

export default function CompletionScreen({ exam, candidateName, paperLabel, onHome }) {
  const summary = summarise(exam.statuses);
  const notVisited = exam.statuses.filter((s) => s === STATUS.NOT_VISITED).length;
  const rows = [
    ["Candidate", candidateName],
    ["Examination", paperLabel],
    ["Total questions", summary.total],
    ["Attempted", summary.attempted],
    ["Not attempted", summary.notAttempted],
    ["Marked for review", summary.markedForReview],
    ["Not visited", notVisited],
    ["Time taken", formatDuration((exam.submittedAt - exam.startedAt) / 1000)],
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <PortalBand title="Examination Summary" />

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-5 text-center @max-3xl:px-8">
        <h2 className="text-[20px] font-bold text-zinc-900 text-balance @max-3xl:text-[17px]">
          {exam.timedOut ? "Time is up! Your examination has been submitted." : "Your examination has been submitted!"}
        </h2>
        <p className="mt-1 text-[13px] text-zinc-600 text-balance @max-3xl:text-[12px]">
          Put your pencil down and review your drawings against each question.
        </p>

        <table className="mt-4 w-full max-w-[380px] border-collapse text-[13px] @max-3xl:max-w-[320px] @max-3xl:text-[12px]">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th className="border border-zinc-300 bg-[#f1f1f1] px-3 py-1.5 text-left font-normal text-zinc-700">
                  {label}
                </th>
                <td className="border border-zinc-300 px-3 py-1.5 text-center font-bold">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <Button className="mt-5" onClick={onHome}>
          Return to Home
        </Button>
      </div>
    </div>
  );
}
