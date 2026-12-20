"use client";

// The time left on the screen in ExamAtHome.js. It really counts down.

import { useEffect, useState } from "react";
import { formatClock } from "@/lib/formatTime";

const START = 84 * 60 + 12;

export default function SceneClock() {
  const [left, setLeft] = useState(START);
  useEffect(() => {
    const timer = setInterval(() => setLeft((s) => (s > 1 ? s - 1 : START)), 1000);
    return () => clearInterval(timer);
  }, []);
  return formatClock(left);
}
