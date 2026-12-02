// Mobile / small-screen layout: no illustration, just a clean
// full-page version of the same interface so text stays readable.
// A slim bar above the app holds the website menu (top-right).

import SiteMenu from "@/components/site/SiteMenu";

export default function MobileShell({ children }) {
  return (
    // overflow-x-clip: the menu's growing circle must not cause sideways scrolling
    <div className="min-h-dvh overflow-x-clip bg-white">
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col">
        <div className="relative z-30 flex shrink-0 justify-end bg-white px-3 py-2">
          <SiteMenu className="relative" />
        </div>
        {children}
      </div>
    </div>
  );
}
