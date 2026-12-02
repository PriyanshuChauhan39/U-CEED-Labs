// Bottom line of the website's text pages:
// "© 2026 U/CEED Labs. All rights reserved." + policy links.

import Link from "next/link";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "/disclaimer", label: "Copyright & Disclaimer" },
  { href: "/privacy", label: "Privacy Policy" },
];

export default function SiteFooter() {
  return (
    <footer className="font-body">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-7 text-[13.5px] text-[#111]/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {SITE.copyrightYear} {SITE.name}. All rights reserved.
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="underline-offset-4 transition-colors hover:text-[#111] hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
