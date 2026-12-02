// Exam-portal style buttons: square-ish corners, blue primary, white outline.

const VARIANTS = {
  primary:
    "bg-[#2b7cc1] text-white border border-[#2470b0] hover:bg-[#2369a6] disabled:bg-[#9cc6e6] disabled:border-[#9cc6e6]",
  // Brighter blue used for the Sign In button on the login card.
  signin: "bg-[#3a9fe3] text-white border border-[#3a9fe3] hover:bg-[#2b8fd3]",
  outline:
    "bg-white text-zinc-800 border border-zinc-300 hover:bg-zinc-50 disabled:text-zinc-400 disabled:hover:bg-white",
};

// "@7xl:" = larger sizes when the interface is ≥ 1280 px wide (full-screen mode).
const SIZES = {
  sm: "h-8 px-3 text-[12px] @7xl:h-9 @7xl:text-[14px]",
  md: "h-9 px-4 text-[13px] @7xl:h-11 @7xl:px-5 @7xl:text-[15px]",
  lg: "h-10 px-6 text-[15px]",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7cc1] disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
