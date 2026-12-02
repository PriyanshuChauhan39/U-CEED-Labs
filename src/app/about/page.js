// The About page: localhost:3000/about
import AboutPage from "@/components/about/AboutPage";

export const metadata = {
  title: "About — U/CEED Labs",
  description:
    "U/CEED Labs is an independent online practice platform for CEED and UCEED design entrance aspirants.",
};

export default function About() {
  return <AboutPage />;
}
