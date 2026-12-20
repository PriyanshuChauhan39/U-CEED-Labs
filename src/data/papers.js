// ─────────────────────────────────────────────────────────────
// Previous year question papers shown on /papers, oldest first.
// They appear in this order, left to right.
//
// The links are the PDFs on the official websites, copied from
//   https://www.ceed.iitb.ac.in/2027/
//   https://www.uceed.iitb.ac.in/2027/downloads.html
// Their address holds the exam year (2027). When a new year's website is
// out, check the file names there and update CEED and UCEED below.
// A value of "" hides that button. Delete a line to remove that year.
// ─────────────────────────────────────────────────────────────

const CEED = "https://www.ceed.iitb.ac.in/2027/downloads";
const UCEED = "https://www.uceed.iitb.ac.in/2027/assets/downloads/qps";

// The line under each exam's heading.
export const ABOUT_PAPERS = {
  UCEED: "Papers exactly as set by IIT Bombay, for undergraduate design admissions. Download any year along with its answer key.",
  CEED: "The postgraduate papers, also set by IIT Bombay. Every year comes with its official answer key, ready to download.",
};

export const PAPERS = {
  UCEED: [
    { year: 2022, paper: `${UCEED}/UCEED2022_Question_Paper.pdf`, answerKey: `${UCEED}/UCEED2022_Answer_Key.pdf` },
    { year: 2023, paper: `${UCEED}/UCEED_2023_Question_Paper.pdf`, answerKey: `${UCEED}/UCEED2023_Answer_Key.pdf` },
    { year: 2024, paper: `${UCEED}/UCEED_2024_Question_Paper.pdf`, answerKey: `${UCEED}/UCEED2024_Answer_Key.pdf` },
    { year: 2025, paper: `${UCEED}/UCEED_2025_Question_Paper.pdf`, answerKey: `${UCEED}/UCEED2025_Answer_Key.pdf` },
    { year: 2026, paper: `${UCEED}/UCEED_2026_Question_Paper.pdf`, answerKey: `${UCEED}/UCEED2026_Answer_Key.pdf` },
  ],
  CEED: [
    // "Qestion" is how the official website spells this file
    { year: 2022, paper: `${CEED}/CEED_2022_Qestion_Paper.pdf`, answerKey: `${CEED}/CEED_2022_Answer_Key.pdf` },
    { year: 2023, paper: `${CEED}/CEED_2023_Question_Paper.pdf`, answerKey: `${CEED}/CEED_2023_Answer_Key.pdf` },
    { year: 2024, paper: `${CEED}/CEED_2024_Question_Paper.pdf`, answerKey: `${CEED}/CEED_2024_Answer_Key.pdf` },
    { year: 2025, paper: `${CEED}/CEED_2025_Question_Paper.pdf`, answerKey: `${CEED}/CEED_2025_Answer_Key.pdf` },
    { year: 2026, paper: `${CEED}/CEED_2026_Question_Paper.pdf`, answerKey: `${CEED}/CEED_2026_Answer_Key.pdf` },
  ],
};
