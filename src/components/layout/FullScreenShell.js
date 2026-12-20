// Full-screen layout: no cubicle illustration — the exam interface
// fills the whole screen at its real size (no zooming).
//
// Components grow their own text, buttons and sidebar on wide
// screens using the "@7xl:" container-query classes (≥ 1280 px).
// Inside the cubicle monitor (1058 px wide) those classes never
// apply, so the monitor view is unchanged.

export default function FullScreenShell({ children }) {
  return <div data-own-cursor="" className="fixed inset-0 flex flex-col overflow-auto bg-white">{children}</div>;
}
