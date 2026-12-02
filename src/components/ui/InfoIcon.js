// Round "i" icon used next to Instructions and on the Part B tab.
// light = lighter blue with a white ring, for use on a blue background.

export default function InfoIcon({ size = 16, light = false }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-serif text-[11px] font-bold italic text-white ${
        light ? "bg-[#6fb2ea] ring-1 ring-white/80" : "bg-[#3a8fd6]"
      }`}
      style={{ width: size, height: size }}
    >
      i
    </span>
  );
}
