// The legal pages (/privacy, /terms, /disclaimer): the document on a white
// sheet, its contents beside it on wide screens, and buttons to the other
// two. The texts are in src/data/legal.js.

import Link from "next/link";
import { Agreement, CopyrightSign, Padlock, Redacted, Scales, Stamp } from "./drawings";
import PageIntro from "@/components/site/PageIntro";
import SitePage from "@/components/site/SitePage";
import { FOCUS, H3, H4, TEXT, WRAP } from "@/components/site/styles";
import { DISCLAIMER, PRIVACY, TERMS } from "@/data/legal";

const PAGES = {
  privacy: { name: "Privacy Policy", doc: PRIVACY, left: <Padlock />, right: <Redacted /> },
  terms: { name: "Terms of Use", doc: TERMS, left: <Agreement />, right: <Scales /> },
  disclaimer: { name: "Copyright & Disclaimer", doc: DISCLAIMER, left: <CopyrightSign />, right: <Stamp /> },
};

const idOf = (title) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export default function LegalPage({ page }) {
  const { doc, left, right } = PAGES[page];
  return (
    <SitePage withContact={false}>
      <PageIntro lead={doc.lead} rest={doc.rest} text={`Last updated: ${doc.updated}`} left={left} right={right}>
        <nav aria-label="Legal pages" className="rise relative mt-7 flex flex-wrap justify-center gap-2 phone:mt-5 phone:gap-1.5" style={{ "--d": "180ms" }}>
          {Object.entries(PAGES).map(([key, { name }]) => (
            <Link
              key={key}
              href={`/${key}`}
              aria-current={key === page ? "page" : undefined}
              className={`inline-flex h-cta-xs items-center rounded-full border px-4 text-detail phone:px-3.5 font-bold transition-colors duration-300 ${FOCUS} ${
                key === page ? "border-ink bg-ink text-white" : "border-ink/20 bg-paper hover:border-ink"
              }`}
            >
              <span className="label">{name}</span>
            </Link>
          ))}
        </nav>
      </PageIntro>

      <div data-quiet className={`${WRAP} grid items-start gap-14 tablet:gap-9 lg:grid-cols-[220px_1fr] lg:tablet:grid-cols-[180px_1fr]`}>
        <nav aria-labelledby="contents" className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pb-2 max-lg:hidden">
          <h2 id="contents" className={H4}>
            Contents
          </h2>
          <ol className="mt-3 text-detail leading-[1.4]">
            {doc.sections.map(({ title }, i) => (
              <li key={title}>
                <a href={`#${idOf(title)}`} className={`flex gap-2.5 rounded-sm py-[5px] text-muted hover:text-ink ${FOCUS}`}>
                  <span className="w-5 shrink-0 tabular-nums">{i + 1}.</span>
                  <span>
                    <span className="hover-line">{title}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className={`rounded-[22px] border border-ink/15 bg-white px-11 py-11 ${TEXT} tablet:px-8 tablet:py-8 phone:rounded-[18px] phone:px-5 phone:py-6`}>
          <div className="max-w-[66ch] space-y-4">
            <Paragraphs of={doc.opening} />
          </div>
          {doc.sections.map((section, i) => (
            <section key={section.title} id={idOf(section.title)} className="mt-9 max-w-[66ch] scroll-mt-4 border-t border-ink/10 pt-8 phone:mt-6 phone:pt-6">
              <h2 className={`${H3} flex gap-2.5 font-bold text-ink`}>
                <span className="tabular-nums">{i + 1}.</span>
                {section.title}
              </h2>
              <div className="mt-3.5 space-y-4">
                <Paragraphs of={section.paragraphs} />
                {section.items && (
                  <ul className="list-disc space-y-2.5 pl-5 marker:text-ink">
                    {section.items.map((item) => (
                      <li key={item.term ?? item} className="pl-1">
                        {item.term ? (
                          <>
                            <strong className="text-ink">{item.term}</strong> {item.text}
                          </>
                        ) : (
                          item
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                <Paragraphs of={section.after} />
              </div>
            </section>
          ))}
        </article>
      </div>
    </SitePage>
  );
}

function Paragraphs({ of = [] }) {
  return of.map((text) => <p key={text}>{withLinks(text)}</p>);
}

// "[words](/address)" → a link
function withLinks(text) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const [, words, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? [];
    if (!href) return part;
    const Tag = href.startsWith("/") ? Link : "a";
    return (
      <Tag
        key={i}
        href={href}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`rounded-sm font-bold break-words text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink ${FOCUS}`}
      >
        {words}
      </Tag>
    );
  });
}
