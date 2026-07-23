"use client";

import { useEffect, useState } from "react";

const FRAMES = ["·", "✢", "✳", "✻", "✽", "✻", "✳", "✢"];

export default function Spinner({ label, animate }: { label: string; animate: boolean }) {
  const [frame, setFrame] = useState(3);
  useEffect(() => {
    if (!animate) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), 120);
    return () => clearInterval(id);
  }, [animate]);
  return (
    <p style={{ color: "var(--accent)" }}>
      {FRAMES[frame]} {label}
    </p>
  );
}
