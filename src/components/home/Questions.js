// The homepage's questions (texts: data/home.js).

import FaqSection from "@/components/site/FaqSection";
import { HOME_FAQS } from "@/data/home";

export default function Questions() {
  return <FaqSection lead="Good to know" rest="before you begin." faqs={HOME_FAQS} />;
}
