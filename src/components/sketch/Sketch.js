"use client";

// Sketch — wraps a line drawing so it draws itself the first time it
// scrolls into view. Once drawn it keeps a slight hand-drawn shimmer
// ("line boil", off with boil={false}) and its own small movement, paused
// while off screen.
// (Styles: "Sketches" in globals.css. Still for "reduce motion".)
// Decorative: hidden from screen readers.

import { useEffect, useRef, useState } from "react";

export default function Sketch({ className = "", rot = 0, delay = 0, float = false, boil = true, children }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setDrawn(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`${boil ? "sketch" : ""} pointer-events-none select-none ${drawn ? "is-drawn" : ""} ${inView ? "" : "is-paused"} ${className}`}
      style={{ "--d": `${delay}ms` }}
    >
      <div className={`h-full ${float ? "float-soft" : ""}`} style={float ? { "--rot": `${rot}deg` } : { rotate: `${rot}deg` }}>
        {children}
      </div>
    </div>
  );
}
