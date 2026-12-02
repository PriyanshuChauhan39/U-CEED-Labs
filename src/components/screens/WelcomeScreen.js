// Screen 1 — Welcome + Sign In.
// Layout inspired by an exam-centre login page: blue strip, grey
// candidate band, and a centred "Login" card.
//
// There is no real account system yet: ANY name and password work.
// The name is shown on every screen; the password is only checked
// for being filled in and is never saved.
// The two dropdowns choose which examination (CEED / UCEED) and which
// paper set (A / B / C) to load.

import { useState } from "react";
import Button from "@/components/ui/Button";
import CandidateAvatar from "@/components/ui/CandidateAvatar";
import { EXAM, EXAM_TYPES, PAPER_SETS } from "@/data/exam";
import { getQuestions } from "@/lib/questionService";

export default function WelcomeScreen({
  initialName = "",
  initialExamId = "",
  initialSetId = "",
  onSignIn,
}) {
  const [name, setName] = useState(initialName);
  const [password, setPassword] = useState("");
  const [examId, setExamId] = useState(initialExamId);
  const [setId, setSetId] = useState(initialSetId);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser reloading the page
    if (!name.trim() || !password) {
      setError("Please enter a name and any password.");
      return;
    }
    if (!examId || !setId) {
      setError("Please select an examination and a paper set.");
      return;
    }
    onSignIn({ name, examId, setId });
  }

  // Summary line under the card, e.g. "UCEED · 2 Questions · 60 Minutes"
  const selectedExam = EXAM_TYPES[examId];
  const summary = selectedExam
    ? `${selectedExam.name} · ${getQuestions(examId, setId || PAPER_SETS[0]).length} Questions · ${selectedExam.durationMinutes} Minutes`
    : "Select an examination and paper set to begin.";

  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="h-5 shrink-0 bg-[#2f5fa7]" />

      {/* Grey band: brand on the left, candidate on the right */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 bg-[#5a5a5a] px-5 py-3 text-white">
        <div>
          <p className="text-[30px] leading-tight font-bold text-[#f5d742]">U/CEED Labs</p>
          <p className="mt-1 text-[12px] text-white/90">
            Keep your drawing sheets, pencils and colours ready before you begin.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[12px]">Candidate Name :</p>
            {/* Updates live as the student types */}
            <p className="max-w-[260px] truncate text-[20px] leading-tight text-[#f5d742]">
              {name.trim() || "—"}
            </p>
            <p className="text-[12px]">
              Subject :{" "}
              <span className="text-[#f5d742]">
                {selectedExam ? `${selectedExam.name} ` : ""}
                {EXAM.title}
              </span>
            </p>
          </div>
          <CandidateAvatar size={62} />
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-5">
        

        {/* Login card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-[400px] rounded-[3px] border border-zinc-300 bg-[#f2f2f2]"
        >
          <h2 className="border-b border-zinc-300 bg-[#d9d9d9] px-5 py-2 text-[13px] font-bold text-zinc-800">
            Login
          </h2>
          <div className="space-y-3 px-5 pt-4 pb-4">
            <IconField
              icon={<UserIcon />}
              label="Candidate name"
              type="text"
              autoComplete="name"
              maxLength={40}
              placeholder="Enter your name"
              value={name}
              onChange={(v) => {
                setName(v);
                setError("");
              }}
            />
            <IconField
              icon={<LockIcon />}
              label="Password"
              type="password"
              autoComplete="off"
              placeholder="Enter any password"
              value={password}
              onChange={(v) => {
                setPassword(v);
                setError("");
              }}
            />
            {/* Examination + paper set, side by side to keep the card compact */}
            <div className="grid grid-cols-2 gap-3">
              <SelectField
                label="Select Examination"
                value={examId}
                onChange={(v) => {
                  setExamId(v);
                  setError("");
                }}
                options={Object.values(EXAM_TYPES).map((e) => ({ value: e.id, label: e.name }))}
              />
              <SelectField
                label="Select Paper Set"
                value={setId}
                onChange={(v) => {
                  setSetId(v);
                  setError("");
                }}
                options={PAPER_SETS.map((s) => ({ value: s, label: `Set ${s}` }))}
              />
            </div>
            <p className="min-h-4 text-[12px] text-red-600" role="alert">
              {error}
            </p>
            <Button type="submit" variant="signin" size="lg" className="w-full">

              Sign In
            </Button>
          </div>
        </form>

        <p className="text-[12px] text-zinc-500">{summary}</p>
      </div>
    </div>
  );
}

// A dropdown styled to match the login inputs. The first, greyed-out
// option is the placeholder ("Select Examination").
function SelectField({ label, value, onChange, options }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-9 w-full appearance-none rounded-[3px] border border-zinc-300 bg-[#efefef] pr-8 pl-3 text-[13px] outline-none focus:border-[#3a9fe3] ${
          value ? "text-zinc-900" : "text-zinc-400"
        }`}
      >
        <option value="" disabled>
          {label}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-zinc-900">
            {o.label}
          </option>
        ))}
      </select>
      {/* Small down arrow */}
      <svg
        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}

// One input with a grey icon box on its left, like the reference login page.
function IconField({ icon, label, onChange, ...inputProps }) {
  return (
    <label className="flex h-9 overflow-hidden rounded-[3px] border border-zinc-300 bg-[#efefef] focus-within:border-[#3a9fe3]">
      <span className="grid w-11 shrink-0 place-items-center border-r border-zinc-300 bg-[#e6e6e6] text-zinc-700">
        {icon}
      </span>
      <span className="sr-only">{label}</span>
      <input
        {...inputProps}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-0 flex-1 bg-[#efefef] px-3 text-[14px] text-zinc-900 outline-none placeholder:text-zinc-400"
      />
    </label>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="7.5" r="4.5" />
      <path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5Z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 10V7a5 5 0 0 1 10 0v3h-2.2V7a2.8 2.8 0 0 0-5.6 0v3Z" />
      <rect x="4.5" y="10" width="15" height="12" rx="1.5" />
      <rect x="11" y="14" width="2" height="4" rx="1" fill="#e6e6e6" />
    </svg>
  );
}
