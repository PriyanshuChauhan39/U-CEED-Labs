// Mobile / small-screen layout: no illustration, just a clean
// full-page version of the same interface so text stays readable.
// A slim bar above the app holds Help and Home.

import ExamControls from "./ExamControls";

export default function MobileShell({ onHelp, onHome, children }) {
  return (
    <div data-own-cursor="" className="min-h-dvh bg-white">
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col">
        <div className="relative z-30 flex shrink-0 justify-end bg-white px-3 py-2">
          <ExamControls onHelp={onHelp} onHome={onHome} />
        </div>
        {children}
      </div>
    </div>
  );
}
