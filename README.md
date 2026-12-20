# U/CEED Labs

A timed Part B practice examination (5 subjective questions, 120 minutes)
in a computer-based-test style interface. On desktop it runs inside the
monitor of an exam-cubicle illustration; on phones it is a full-page layout.

## Run it

```bash
npm install      # first time only
npm run dev      # then open http://localhost:3000
```

## Journey

Homepage (`/`) → Practice (`/practice`): Welcome → Instructions → Examination (timer starts here) → Submit → Summary

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/questions/` | **The question papers** — one file per examination + set (e.g. `uceed-set-b.js`) |
| `src/data/exam.js` | Examinations (CEED 120 min, UCEED 60 min) and paper sets (A/B/C) |
| `src/lib/examState.js` | All exam rules (navigation, Save & Next, Mark for Review, submit) |
| `src/lib/questionStatus.js` | The 5 question statuses and counting helpers |
| `src/lib/examStorage.js` | Safety copy of the exam in case the browser crashes; erased when the student leaves |
| `src/hooks/useExamTimer.js` | Countdown based on a saved deadline |
| `src/hooks/useExitGuard.js` | Warns before leaving a running exam (Back, refresh, close) |
| `src/components/layout/ExamControls.js` | Help and Home buttons beside the exam |
| `src/components/home/` | Homepage, one file per section |
| `src/data/home.js` | Homepage wording |
| `src/data/papers.js` | Previous year papers (`/papers`): paste PDF links here |
| `src/data/examGuide.js` | Exam date, key facts, brochure links and questions on `/papers`: update every exam year |
| `src/data/site.js` | About page wording, links and contact details |
| `src/data/legal.js` | Privacy policy, terms and copyright texts |
| `src/data/resources.js` | Resource library (`/resources`): links, text and thumbnails |
| `src/components/site/styles.js` | Type sizes used across the website |
| `src/components/sketch/` | Line drawings (`drawings.js`), pen handwriting and grid paper |
| `src/components/site/SiteFooter.js` | Footer sheet; the falling letters behind it are in `FooterLetters.js` |
| `src/components/DesignPrepApp.js` | Holds the state and picks which screen to show |
| `src/components/start/` | Choosing the examination and set, the first step of a practice |
| `src/components/getready/` | The “pencils ready?” loading screen before sign-in (texts in `src/data/getReady.js`) |
| `src/components/screens/` | Welcome, Instructions, Exam, Completion screens |
| `src/components/exam/` | Top bar, question panel, action bar, sidebar, palette, submit dialog |
| `src/components/ui/` | Buttons, brand mark, avatar, info icon, title band |
| `src/components/layout/` | Cubicle background + monitor scaling (don't change unless the image changes) |
| `src/app/globals.css` | Background + monitor alignment percentages, exam fonts |

## Question statuses

Not Visited · Not Attempted · Attempted · Marked for Review · Attempted & Marked for Review.
- **Save & Next** → Attempted
- **Mark for Review & Next** → Marked for Review (or Attempted & Marked if it was already Attempted)
- **Clear Response** → back to Not Attempted
- Palette numbers and **Previous** only move between questions.

## Question papers

| Examination | Duration | Questions | Sets |
| --- | --- | --- | --- |
| CEED | 120 minutes | 5 × 20 marks | A, B, C |
| UCEED | 60 minutes | Drawing (50) + Design Aptitude (50) | A, B, C |

All six papers use questions supplied by the project owner: CEED Sets A–C come
from the "CEED Mock" PDF, and UCEED Sets A–C from the owner's question text.
Question images live in `public/images/questions/ceed/`.
