"use client";

import { useState } from "react";
import TerminalWindow from "./TerminalWindow";
import PixelSprite from "./PixelSprite";
import StoryView from "./StoryView";
import { useWindows } from "./Desktop";
import { useStoryPlayer } from "@/hooks/useStoryPlayer";
import { identity } from "@/content/identity";
import { chapters } from "@/content/chapters";
import styles from "./MainTerminal.module.css";

export default function MainTerminal() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [motion] = useState(true); // real setting in Task 13
  const player = useStoryPlayer(chapterIndex, motion);
  const { spawn } = useWindows();

  const nextChapter = () =>
    setChapterIndex((i) => Math.min(i + 1, chapters.length - 1));

  const modeToggle = (
    <div className={styles.modeToggle}>
      <span className={styles.modeActive}>&gt;_ Read in Terminal</span>
      <button className={styles.modeInactive} onClick={() => {/* wired in Task 12 */}}>
        ¶ Read as Article
      </button>
    </div>
  );

  return (
    <TerminalWindow headerRight={modeToggle} onRedClick={() => {/* wired in Task 12 */}}>
      <div className={styles.main}>
        <div className={styles.identity}>
          <PixelSprite />
          <div>
            <div className={styles.name}>{identity.name}</div>
            <div className={styles.sub}>{identity.tagline}</div>
            <div className={styles.years}>{identity.years}</div>
          </div>
        </div>

        <div className={styles.tabs}>
          <span className={styles.tabsLabel}>Chapter:</span>
          {chapters.map((c, i) => (
            <button
              key={c.id}
              className={`${styles.tab} ${i === chapterIndex ? styles.tabActive : ""}`}
              onClick={() => setChapterIndex(i)}
            >
              {c.numeral}. {c.title}
            </button>
          ))}
        </div>

        <div className={styles.storyArea}>
          <StoryView player={player} onNextChapter={nextChapter} onReopen={spawn} />
        </div>

        <div className={styles.commandArea}>
          {/* Replaced by <CommandBar> in Task 12 */}
          <span className={styles.promptMark}>❯</span>
          <span className={styles.prompt}>Type a command or /help</span>
        </div>

        <div className={styles.statusBar}>
          <span>/ to type a command</span>
          <span>
            Chapter {chapterIndex + 1} of {chapters.length}
          </span>
        </div>
      </div>
    </TerminalWindow>
  );
}
