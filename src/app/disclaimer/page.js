// Copyright & Disclaimer page: localhost:3000/disclaimer
import LegalPage from "@/components/legal/LegalPage";

export const metadata = {
  title: "Copyright & Disclaimer — U/CEED Labs",
  description: "U/CEED Labs is an independent educational practice platform. Read our copyright and disclaimer.",
};

export default function DisclaimerPage() {
  return <LegalPage page="disclaimer" />;
}
