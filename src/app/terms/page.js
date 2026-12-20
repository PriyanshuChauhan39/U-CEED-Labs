// Terms of Use page: localhost:3000/terms
import LegalPage from "@/components/legal/LegalPage";

export const metadata = {
  title: "Terms of Use — U/CEED Labs",
  description: "The terms for using U/CEED Labs, an independent practice platform.",
};

export default function TermsPage() {
  return <LegalPage page="terms" />;
}
