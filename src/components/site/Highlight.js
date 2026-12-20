// Words in [brackets] are gone over with a marker, one after another, as the
// text scrolls in (.marker in globals.css; needs a <Reveal> around it).

const MARKERS = ["var(--color-lime)", "var(--color-lilac)", "var(--color-sun)"];

export default function Highlight({ children }) {
  return children.split(/\[(.+?)\]/).map((part, i) =>
    i % 2 ? (
      <mark key={part} className="marker" style={{ "--marker": MARKERS[((i - 1) / 2) % 3], "--i": (i - 1) / 2 }}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}
