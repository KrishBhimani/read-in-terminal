"use client";

import { useRef, useState } from "react";
import styles from "./TerminalWindow.module.css";

type Props = {
  title?: string;
  headerRight?: React.ReactNode;
  onClose?: () => void;
  onRedClick?: () => void;
  floating?: boolean;
  position?: { x: number; y: number };
  z?: number;
  width?: number | string;
  className?: string;
  onFocus?: () => void;
  onMove?: (x: number, y: number) => void;
  children: React.ReactNode;
};

export default function TerminalWindow({
  title,
  headerRight,
  onClose,
  onRedClick,
  floating,
  position,
  z,
  width,
  className,
  onFocus,
  onMove,
  children,
}: Props) {
  const [wiggling, setWiggling] = useState(false);
  const dragOrigin = useRef<{ dx: number; dy: number } | null>(null);

  const redAction = onClose ?? onRedClick;

  function handlePointerDown(e: React.PointerEvent) {
    if (!floating || !onMove || !position) return;
    if ((e.target as HTMLElement).closest("button")) return;
    dragOrigin.current = { dx: e.clientX - position.x, dy: e.clientY - position.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragOrigin.current || !onMove) return;
    onMove(e.clientX - dragOrigin.current.dx, e.clientY - dragOrigin.current.dy);
  }

  function handlePointerUp() {
    dragOrigin.current = null;
  }

  function wiggle() {
    setWiggling(true);
    setTimeout(() => setWiggling(false), 350);
  }

  return (
    <div
      className={`${styles.window} ${floating ? `${styles.floating} ${styles.draggable}` : ""} ${className ?? ""}`}
      style={{
        left: floating ? position?.x : undefined,
        top: floating ? position?.y : undefined,
        zIndex: z,
        width,
      }}
      onPointerDown={onFocus}
    >
      <div
        className={styles.header}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div className={styles.lights}>
          <button
            aria-label={onClose ? "Close window" : "Close (spoiler: it won't)"}
            className={`${styles.light} ${styles.red} ${redAction ? styles.clickable : ""}`}
            onClick={redAction}
          />
          <button
            aria-label="Minimize (decorative)"
            className={`${styles.light} ${styles.yellow} ${wiggling ? styles.wiggling : ""}`}
            onClick={wiggle}
          />
          <button
            aria-label="Zoom (decorative)"
            className={`${styles.light} ${styles.green} ${wiggling ? styles.wiggling : ""}`}
            onClick={wiggle}
          />
        </div>
        {title && <span className={styles.title}>{title}</span>}
        {headerRight && <div className={styles.headerRight}>{headerRight}</div>}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
