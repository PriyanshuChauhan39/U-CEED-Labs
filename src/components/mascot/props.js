// Things the mascot can hold: an arm's `holds` (poses.js). Each is drawn
// from the palm at 0,0, with the hand pointing right. In the halo pass the
// same shape is drawn in white, a little wider.

const BLACK = "var(--color-ink)";

export const pencil = (halo) => (
  <g transform="rotate(20)">
    {halo ? (
      <path d="M-32-6H44L66 0 44 6H-32z" fill="#fff" stroke="#fff" strokeWidth={3.4 + halo * 2} />
    ) : (
      <g stroke={BLACK} strokeWidth="3.4">
        <path fill="var(--color-sun)" d="M-32-6H44V6H-32z" />
        <path fill="var(--color-lilac)" d="M-32-6h9V6h-9z" />
        <path fill="#fdd9a0" d="M44-6L66 0 44 6z" />
        <path fill={BLACK} d="M60-1.8L67 0 60 1.8z" />
      </g>
    )}
  </g>
);

/** A pencil as tall as the mascot, held like a broom: its tip is 134 away. */
export const bigPencil = (halo) => (
  <g transform="rotate(56)">
    {halo ? (
      <path d="M-108-11H100L134 0 100 11H-108z" fill="#fff" stroke="#fff" strokeWidth={4.6 + halo * 2} />
    ) : (
      <g stroke={BLACK} strokeWidth="4.6">
        <path fill="var(--color-sun)" d="M-108-11H100V11H-108z" />
        <path fill="#fff" d="M-108-11h22V11h-22z" />
        <path fill="#fdd9a0" d="M100-11L134 0 100 11z" />
        <path fill={BLACK} d="M121-4.200L134 0 121 4.200z" />
        <path strokeWidth="2.4" d="M-80 2H94" />
      </g>
    )}
  </g>
);

/** A fountain pen. */
export const pen = () => (
  <g transform="rotate(20)" stroke={BLACK} strokeWidth="3.4">
    <path fill="var(--color-blue)" d="M-32-6.500H36V6.500H-32z" />
    <path fill="var(--color-sun)" d="M2-6.500h7V6.500H2z" />
    <path fill="#fff" d="M36-6.500L50-5.500 70 0 50 5.500 36 6.500z" />
    <path strokeWidth="2.4" d="M54 0H68" />
  </g>
);

/** A spanner. */
export const wrench = () => (
  <g transform="rotate(8)" stroke={BLACK} strokeWidth="3.4">
    <path fill="#fff" d="M-26-6.500H36C40-17 52-21 62-17L52-6V6L62 17C52 21 40 17 36 6.500H-26A6.500 6.500 0 0 1-26-6.500z" />
    <path strokeWidth="2.600" d="M30 0H14" />
  </g>
);

/** A closed envelope, hanging in front of the hand. */
export const letter = () => (
  <g className="m-letter" stroke={BLACK} strokeWidth="4" fill="none">
    <path fill="#fff" d="M2-25H74V23H2z" />
    <path strokeWidth="3.400" d="M2-24L38 4 74-24" />
    <path stroke="none" fill="var(--color-orange)" d="M38-5l5 5-5 7-5-7z" />
  </g>
);
