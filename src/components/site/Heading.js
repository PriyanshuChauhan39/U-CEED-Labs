// The website's headline voice: a bold sans opening, finished in serif.
// `isName`: the heading ends with our name, which is always bold sans, so the
// two voices swap places.
// Use inside an <h1> or <h2>.

export default function Heading({ lead, rest, isName = false }) {
  return (
    <>
      <span className={isName ? "font-second" : "font-bold"}>{lead}</span> <span className={isName ? "font-bold" : "font-second"}>{rest}</span>
    </>
  );
}
