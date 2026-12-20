// The menu icon. Place it inside a button with the "group" class.
// Soft "settle" curve for the morph.
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

// Two lines → × :
//   closed: a full line above a shorter one (right-aligned);
//           on hover the short line slides out to full length.
//   open:   both meet in the middle and rotate into an ×.
export default function MorphingLines({ open }) {
  const line =
    "absolute right-0 block h-[2px] rounded-full bg-current transition-[translate,rotate,width] duration-500 motion-reduce:transition-none";
  const ease = { transitionTimingFunction: EASE_OUT };
  return (
    <span aria-hidden="true" className="relative block h-[12px] w-[18px]">
      <span
        className={`${line} top-[2px] w-[18px] ${open ? "translate-y-[3px] rotate-45" : ""}`}
        style={ease}
      />
      <span
        className={`${line} top-[8px] ${
          open ? "w-[18px] -translate-y-[3px] -rotate-45" : "w-[11px] group-hover:w-[18px]"
        }`}
        style={ease}
      />
    </span>
  );
}
