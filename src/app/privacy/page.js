// Privacy Policy page: localhost:3000/privacy
import LegalPage from "@/components/legal/LegalPage";

export const metadata = {
  title: "Privacy Policy — U/CEED Labs",
  description: "How U/CEED Labs handles information submitted through the platform.",
};

export default function PrivacyPage() {
  return <LegalPage page="privacy" />;
}
