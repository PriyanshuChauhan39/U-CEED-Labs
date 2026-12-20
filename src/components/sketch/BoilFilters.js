// Three almost identical "wobble" filters. Switching between them makes
// pen lines shimmer slightly, like frames of a hand-drawn animation.
// Rendered once per page.

export default function BoilFilters() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      {[1, 2, 3].map((n) => (
        <filter key={n} id={`boil-${n}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed={n * 7} />
          <feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      ))}
    </svg>
  );
}
