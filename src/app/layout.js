// The outer HTML shell shared by every page: fonts, page title, global CSS.
//
// Fonts: Satoshi (loaded in globals.css) for everything, and Newsreader,
// a serif from Google Fonts, for the second half of headlines.
// The exam screens keep their own exam-portal fonts (Arial / Times).
import { Newsreader } from "next/font/google";
import HandCursor from "@/components/site/HandCursor";
import TapColour from "@/components/site/TapColour";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata = {
  title: "U/CEED Labs — Practice for UCEED and CEED",
  description:
    "An independent practice platform for UCEED and CEED aspirants: timed Part B papers in an exam-like interface, previous year papers and learning resources.",
};

export default function RootLayout({ children }) {
  return (
    // data-scroll-behavior: page changes jump to the top instantly, while
    // links within a page scroll smoothly.
    <html lang="en" data-scroll-behavior="smooth" className={`${newsreader.variable} antialiased`}>
      <body>
        {children}
        <HandCursor />
        <TapColour />
      </body>
    </html>
  );
}
