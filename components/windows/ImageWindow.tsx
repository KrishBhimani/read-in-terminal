"use client";

import { useState } from "react";
import type { WindowSpec } from "@/lib/story";
import styles from "./windows.module.css";

export default function ImageWindow({ spec }: { spec: Extract<WindowSpec, { kind: "image" }> }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={styles.imageBody}>
      {failed ? (
        <p className={styles.imageError}>Error: {spec.title} not found</p>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={spec.src} alt={spec.alt} onError={() => setFailed(true)} />
      )}
    </div>
  );
}
