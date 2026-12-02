// The outer HTML shell shared by every page: fonts, page title, global CSS.
//
// Fonts (free Google Fonts, served by Next.js):
//   • Bricolage Grotesque — expressive display face for headings ("font-display")
//   • DM Sans            — clean body face for the menu and About page ("font-body")
// The exam screens keep their own exam-portal fonts (Arial / Times).
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: "U/CEED Labs — Part B Practice",
  description:
    "Practise CEED and UCEED Part B design questions in a timed, exam-like interface.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
