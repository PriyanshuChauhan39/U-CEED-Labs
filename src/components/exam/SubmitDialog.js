// "Are you sure?" box shown inside the monitor before submitting.

import Button from "@/components/ui/Button";

export default function SubmitDialog({ summary, onCancel, onConfirm }) {
  const rows = [
    ["Total questions", summary.total],
    ["Attempted", summary.attempted],
    ["Not attempted", summary.notAttempted],
    ["Marked for review", summary.markedForReview],
  ];

  return (
    <div
      className="absolute inset-0 z-10 grid place-items-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-title"
    >
      <div className="w-full max-w-[430px] border border-zinc-400 bg-white shadow-lg">
        <h2 id="submit-title" className="bg-[#2b86c5] px-4 py-2 text-[14px] font-bold text-white">
          Submit Examination
        </h2>
        <div className="p-4">
          <table className="w-full border-collapse text-[13px]">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <th className="border border-zinc-300 bg-[#f1f1f1] px-3 py-1.5 text-left font-normal text-zinc-700">
                    {label}
                  </th>
                  <td className="w-20 border border-zinc-300 px-3 py-1.5 text-center font-bold">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[13px] text-zinc-700">
            Are you sure you want to submit? You will not be able to return to the
            examination.
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={onCancel} autoFocus>
              No, return to exam
            </Button>
            <Button onClick={onConfirm}>Yes, submit</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
