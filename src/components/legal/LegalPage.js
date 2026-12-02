// Layout for the policy pages (/disclaimer, /privacy), matching the
// About page: same header, fonts, spacing and footer.
// `section` comes from ABOUT.disclaimer / ABOUT.privacy in src/data/site.js.

import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/about/Reveal";
import { SITE } from "@/data/site";

export const LAST_UPDATED = "1 December 2026";

export default function LegalPage({ section }) {
  return (
    <div className="font-body min-h-dvh bg-white text-[#111]">
      {/* "‹ U/CEED Labs" in the header goes back to About */}
      <PageHeader backHref="/about" backLabel="Back to About" />

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
          <h1 className="rise font-display max-w-3xl text-[44px] leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-[72px]">
            {section.heading}
          </h1>
          <p className="rise mt-6 text-[15px] text-[#111]/55" style={{ "--d": "100ms" }}>
            Last updated: {LAST_UPDATED}
          </p>
        </section>

        <div className="pb-20">
          {section.parts.map((part, i) => (
            <Reveal
              as="section"
              key={part.title}
              delay={Math.min(i, 3) * 60}
              className="grid gap-4 py-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12"
            >
              <h2 className="font-display text-[24px] leading-tight font-extrabold tracking-[-0.03em] sm:text-[28px]">
                {part.title}
              </h2>
              <div className="space-y-4 text-[17px] leading-relaxed text-[#111]/75">
                {part.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {part.items && (
                  <ul className="list-disc space-y-2 pl-5 marker:text-[#2b7cc1]">
                    {part.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {part.contact && (
                  <p>
                    For questions or concerns regarding privacy, users can contact us at:{" "}
                    <a
                      href={`mailto:${SITE.contactEmail}`}
                      className="font-medium text-[#2b7cc1] underline underline-offset-4"
                    >
                      {SITE.contactEmail}
                    </a>
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
