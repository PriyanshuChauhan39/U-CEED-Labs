// Bottom buttons under the question.
//   Mark for Review & Next → Marked for Review (or Attempted & Marked)
//   Clear Response         → back to Not Attempted
//   Save & Next            → Attempted
// On phones, Submit Test also lives here (the sidebar's copy is hidden).

import Button from "@/components/ui/Button";

// On phones the buttons share two full rows.
const FIT = "@max-lg:grow @max-lg:px-1.5 @max-lg:text-[12px]";

export default function ActionBar({
  isFirst,
  onPrevious,
  onMarkNext,
  onClearResponse,
  onSaveNext,
  onSubmit,
}) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-zinc-300 bg-white px-3 py-2 @max-lg:px-4 @7xl:px-5 @7xl:py-3">
      <div className="flex gap-2 @max-lg:w-full @max-lg:gap-1.5">
        <Button className={FIT} variant="outline" onClick={onMarkNext}>
          Mark for Review &amp; Next
        </Button>
        <Button className={FIT} variant="outline" onClick={onClearResponse}>
          Clear Response
        </Button>
        <Button className={FIT} variant="outline" onClick={onPrevious} disabled={isFirst}>
          Previous
        </Button>
      </div>
      <div className="flex gap-2 @max-lg:w-full @max-lg:gap-1.5">
        <Button className={`${FIT} @3xl:hidden`} variant="outline" onClick={onSubmit}>
          Submit Test
        </Button>
        <Button className={FIT} onClick={onSaveNext}>Save &amp; Next</Button>
      </div>
    </div>
  );
}
