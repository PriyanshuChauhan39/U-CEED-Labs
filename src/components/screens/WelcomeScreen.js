// Screen 1 — Welcome + Sign In.
// Layout inspired by an exam-centre login page: blue strip, grey
// candidate band, and a centred "Login" card.
//
// There is no real account system yet: ANY name and password work.
// The name is shown on every screen; the password is only checked
// for being filled in and is never saved.
// The examination and paper set were chosen just before (start/ChoosePaper.js).

import { useState } from "react";
import Button from "@/components/ui/Button";
import CandidateAvatar from "@/components/ui/CandidateAvatar";
import { EXAM } from "@/data/exam";

export default function WelcomeScreen({ initialName = "", examName, summary, onSignIn }) {
  const [name, setName] = useState(initialName);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser reloading the page
    if (!name.trim() || !password) {
      setError("Please enter a name and any password!");
      return;
    }
    onSignIn({ name });
  }

  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="h-5 shrink-0 bg-[#2f5fa7]" />

      {/* Grey band: brand on the left, candidate on the right */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 bg-[#5a5a5a] px-5 py-3 @max-3xl:gap-x-6 @max-3xl:gap-y-2.5 @max-3xl:px-6 text-white">
        <div>
          <p className="text-[30px] leading-tight @max-3xl:text-[20px] font-bold text-[#f5d742]">U/CEED Labs</p>
          <p className="mt-1 text-[12px] text-white/90 @max-3xl:mt-0.5 @max-3xl:text-[11px]">
            Keep your drawing sheets, pencils and eraser ready before you begin.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[12px] @max-3xl:text-[11px]">Candidate Name :</p>
            {/* Updates live as the student types */}
            <p className="max-w-[260px] truncate text-[20px] leading-tight @max-3xl:text-[15px] text-[#f5d742]">
              {name.trim() || "—"}
            </p>
            <p className="text-[12px] @max-3xl:text-[11px]">
              Subject :{" "}
              <span className="text-[#f5d742]">
                {examName} {EXAM.title}
              </span>
            </p>
          </div>
          <span className="@max-3xl:[zoom:0.75]">
            <CandidateAvatar size={62} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-5 @max-3xl:px-8">
        

        {/* Login card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-[400px] rounded-[3px] @max-3xl:max-w-[340px] border border-zinc-300 bg-[#f2f2f2]"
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
              // Masked by styling, not type="password": any password works here,
              // and Chrome would check it and open its own "change your
              // password" warning over the exam.
              type="text"
              style={{ WebkitTextSecurity: "disc" }}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="Enter any password"
              value={password}
              onChange={(v) => {
                setPassword(v);
                setError("");
              }}
            />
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
