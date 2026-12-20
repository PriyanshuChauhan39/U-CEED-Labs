// ─────────────────────────────────────────────────────────────
// The homepage (/). Short and centred: one idea per section.
//   Text         → src/data/home.js
//   Type sizes   → components/site/styles.js
//   Colours      → @theme in src/app/globals.css
// Papers and resources have their own pages: /papers and /resources.
// ─────────────────────────────────────────────────────────────

import SitePage from "@/components/site/SitePage";
import Hero from "./Hero";
import Exams from "./Exams";
import Showcase from "./Showcase";
import Shelves from "./Shelves";
import Questions from "./Questions";

export default function HomePage() {
  return (
    <SitePage>
      <Hero />
      <Exams />
      <Showcase />
      <Shelves />
      <Questions />
    </SitePage>
  );
}
