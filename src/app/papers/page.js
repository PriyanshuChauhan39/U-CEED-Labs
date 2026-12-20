// Previous year papers: localhost:3000/papers
import PapersPage from "@/components/papers/PapersPage";

export const metadata = {
  title: "Previous year papers — U/CEED Labs",
  description: "UCEED and CEED question papers with answer keys, and the key facts of the 2027 exams.",
};

export default function Papers() {
  return <PapersPage />;
}
