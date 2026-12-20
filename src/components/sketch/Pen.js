// The pen every drawing is made with.
//   <Art>   an SVG sheet
//   <Line>  one pen stroke; `i` is its place in the drawing order
//   <Tint>  a flat colour patch, laid in after the lines
//   <Hidden> a dashed construction line (fades in: dashes can't be drawn)

export function Art({ box, className = "w-full", children }) {
  return (
    <svg viewBox={box} className={`block overflow-visible ${className}`} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function Line({ i = 0, t, ...rest }) {
  return <path pathLength="1" className="pen-line" style={{ "--i": i, ...(t ? { "--t": `${t}ms` } : {}) }} {...rest} />;
}

export function Tint({ i = 6, color = "sun", ...rest }) {
  return <path className="pen-tint" stroke="none" fill={`var(--color-${color})`} style={{ "--i": i }} {...rest} />;
}

export function Hidden({ i = 6, ...rest }) {
  return <path className="pen-tint" strokeWidth="1.6" strokeDasharray="4 5" style={{ "--i": i }} {...rest} />;
}
