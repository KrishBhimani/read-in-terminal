"use client";

import { useState } from "react";
import { filterCommands, findCommand, parseInput, Command } from "@/lib/commands";
import styles from "./CommandBar.module.css";

type Props = {
  commands: Command[];
  onCommand: (c: Command) => void;
  onFreeText: (text: string) => void;
  onUnknown: (name: string) => void;
};

export default function CommandBar({ commands, onCommand, onFreeText, onUnknown }: Props) {
  const [value, setValue] = useState("");
  const [sel, setSel] = useState(0);

  const showPopup = value.trimStart().startsWith("/");
  const matches = showPopup ? filterCommands(commands, value) : [];
  const clampedSel = Math.min(sel, Math.max(matches.length - 1, 0));

  function submit() {
    const parsed = parseInput(value);
    if (parsed.kind === "empty") return;
    if (parsed.kind === "text") onFreeText(parsed.text);
    else {
      // Popup selection wins if the popup is open and has matches.
      const chosen = matches.length > 0 ? matches[clampedSel] : findCommand(commands, parsed.name);
      if (chosen) onCommand(chosen);
      else onUnknown(parsed.name);
    }
    setValue("");
    setSel(0);
  }

  function handleKey(e: React.KeyboardEvent) {
    if (showPopup && matches.length > 0) {
      if (e.key === "ArrowDown") { setSel((s) => (s + 1) % matches.length); e.preventDefault(); return; }
      if (e.key === "ArrowUp") { setSel((s) => (s - 1 + matches.length) % matches.length); e.preventDefault(); return; }
      if (e.key === "Tab") { setValue(`/${matches[clampedSel].name}`); e.preventDefault(); return; }
      if (e.key === "Escape") { setValue(""); setSel(0); e.preventDefault(); return; }
    }
    if (e.key === "Enter") { submit(); e.preventDefault(); }
  }

  return (
    <div className={styles.wrap}>
      {showPopup && matches.length > 0 && (
        <div className={styles.popup}>
          {matches.map((c, i) => (
            <button
              key={c.name}
              className={`${styles.row} ${i === clampedSel ? styles.rowActive : ""}`}
              onClick={() => { onCommand(c); setValue(""); setSel(0); }}
            >
              <span className={styles.rowName}>/{c.name}</span>
              <span className={styles.rowDesc}>{c.description}</span>
            </button>
          ))}
        </div>
      )}
      <div className={styles.inputRow}>
        <span className={styles.mark}>❯</span>
        <input
          className={styles.input}
          value={value}
          placeholder="Type a command or /help"
          onChange={(e) => { setValue(e.target.value); setSel(0); }}
          onKeyDown={handleKey}
          aria-label="Command input"
        />
      </div>
    </div>
  );
}
