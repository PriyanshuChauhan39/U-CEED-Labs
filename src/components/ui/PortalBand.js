// The blue strip + light-blue title band used on the Instructions
// and Summary screens. An optional item can sit on the right (e.g. the timer).

export default function PortalBand({ title, right }) {
  return (
    <div className="shrink-0">
      <div className="h-5 bg-[#2f5fa7]" />
      <div className="flex items-center justify-between bg-[#b7e1f2] px-4 py-1.5">
        <h1 className="text-[17px] font-bold text-zinc-600">{title}</h1>
        {right}
      </div>
    </div>
  );
}
