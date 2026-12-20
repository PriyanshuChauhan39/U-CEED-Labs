"use client";

// Desktop layout: the cubicle illustration fills the window and the
// app is placed exactly on the monitor's screen.

import Image from "next/image";
import MonitorScreen from "./MonitorScreen";
import ExamControls from "./ExamControls";

export default function ExamCubicle({ onHelp, onHome, children }) {
  return (
    <div data-own-cursor="" className="fixed inset-0 overflow-hidden">
      <div className="cubicle-stage">
        {/* Your original illustration, shown as-is. */}
        <Image
          src="/images/exam-cubicle.png"
          alt=""
          fill
          preload
          sizes="(min-aspect-ratio: 16/9) 100vw, 178vh"
          className="pointer-events-none select-none"
          draggable={false}
        />

        <div className="monitor-screen">
          <MonitorScreen>{children}</MonitorScreen>
        </div>
      </div>

      {/* Help and Home — top-right of the window, outside the monitor */}
      <ExamControls onHelp={onHelp} onHome={onHome} className="absolute top-3 right-3 z-40 sm:top-4 sm:right-4" />
    </div>
  );
}
