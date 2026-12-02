// Copyright & Disclaimer page: localhost:3000/disclaimer
import LegalPage from "@/components/legal/LegalPage";
import { ABOUT } from "@/data/site";

export const metadata = {
  title: "Copyright & Disclaimer — U/CEED Labs",
  description: "U/CEED Labs is an independent educational practice platform. Read our copyright and disclaimer.",
};

export default function DisclaimerPage() {
  return <LegalPage section={ABOUT.disclaimer} />;
}
