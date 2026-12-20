"use client";

// Reveal — fades and lifts its content in when it scrolls into view.
// Other props, such as data-quiet, go to the element itself.
// (Styles: .reveal / .is-visible in globals.css. Respects "reduce motion".)

import { useEffect, useRef, useState } from "react";

export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // animate once
        }
      },
      // The huge top margin treats everything ABOVE the screen as "seen",
      // so a fast jump down the page (End key, links) never leaves a block
      // stuck invisible. Blocks below the screen still wait to scroll in.
      { threshold: 0.12, rootMargin: "100000px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
