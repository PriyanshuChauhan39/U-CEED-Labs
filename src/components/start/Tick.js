// A box that gets ticked by hand.

export default function Tick({ on, className = "size-[18px]" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className={`overflow-visible ${className} ${on ? "is-drawn" : ""}`}>
      <path strokeWidth="2" fill="var(--color-white)" d="M3 4.4C9 3.6 15 3.8 20.6 4C21 9.6 20.8 15 20.4 20.6C14.6 21 9 20.8 3.6 20.4C3 15 2.8 9.8 3 4.4Z" />
      {on && <path pathLength="1" className="pen-line" style={{ "--i": 1, "--t": "360ms" }} strokeWidth="3" d="M6.6 12C8.6 13.8 10 15.4 11.2 17.4C14 11 18 5 24.4 -.4" />}
    </svg>
  );
}
