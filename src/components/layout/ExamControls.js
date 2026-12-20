// The two controls outside the exam interface: Home, and Help, which opens
// a pop-up (exam/HelpDialog.js). As tall as the website's tertiary buttons.

const PILL =
  "font-body inline-flex h-cta-sm items-center justify-center gap-2 rounded-full bg-ink text-detail phone:gap-1.5 font-bold text-white transition-colors duration-300 hover:bg-sun hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1]";

export default function ExamControls({ onHelp, onHome, className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button type="button" onClick={onHelp} aria-haspopup="dialog" className={`${PILL} pr-5 pl-3.5 phone:pr-4 phone:pl-3`}>
        <Icon d="M9.2 9.2a2.9 2.9 0 1 1 4.3 2.6c-1 .5-1.5 1.1-1.5 2.2M12 17v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        <span className="label">Help</span>
      </button>
      <button type="button" onClick={onHome} aria-label="Home" title="Home" className={`${PILL} w-cta-sm`}>
        <Icon d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1ZM10 20v-5.5h4V20" />
      </button>
    </div>
  );
}

function Icon({ d }) {
  return (
    <svg className="size-5 phone:size-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
