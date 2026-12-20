// The frame around every website page: skip link, floating header, main
// content on moving graph paper (LiveGrid: its coloured markers keep clear of
// everything marked data-quiet), footer. Other props go to the footer (SiteFooter.js).

import LiveGrid from "@/components/sketch/LiveGrid";
import ScrollHover from "./ScrollHover";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import SmoothScroll from "./SmoothScroll";

export default function SitePage({ withContact = true, children, ...footer }) {
  return (
    <div className="font-body min-h-dvh bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[14px] focus:text-white"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollHover />
      <SiteHeader />
      <main id="main" className="overflow-x-clip">
        <div className="relative isolate">
          <LiveGrid page className="-top-24" />
          {children}
        </div>
      </main>
      <SiteFooter withContact={withContact} {...footer} />
    </div>
  );
}
