"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import TerminalWindow from "./TerminalWindow";
import PixelSprite from "./PixelSprite";
import StoryView from "./StoryView";
import CommandBar from "./CommandBar";
import { useWindows } from "./Desktop";
import { useStoryPlayer } from "@/hooks/useStoryPlayer";
import { identity } from "@/content/identity";
import { chapters } from "@/content/chapters";
import { makeCommands } from "@/content/commandDefs";
import type { Command, CommandContext } from "@/lib/commands";
import { pickResponse } from "@/lib/witty";
import { wittyPool, articleRefusal, closeMainRefusal, unknownCommand } from "@/content/responses";
import { loadSettings, saveTheme, saveMotion } from "@/lib/settings";
import styles from "./MainTerminal.module.css";

export default function MainTerminal() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [motion, setMotionState] = useState(true);
  const [consoleLines, setConsoleLines] = useState<string[]>([]);
  const [lastWitty, setLastWitty] = useState<number | null>(null);
  const player = useStoryPlayer(chapterIndex, motion);
  const { spawn } = useWindows();
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleLines.length > 0)
      consoleRef.current?.scrollIntoView({ block: "end" });
  }, [consoleLines]);

  // Boot: apply persisted settings (theme was already set pre-paint by the layout script).
  useEffect(() => {
    const s = loadSettings();
    setMotionState(s.motion);
    document.documentElement.dataset.theme = s.theme;
  }, []);

  function setMotion(v: boolean | ((m: boolean) => boolean)) {
    setMotionState((m) => {
      const next = typeof v === "function" ? v(m) : v;
      saveMotion(next);
      return next;
    });
  }

  function goToChapter(i: number) {
    setChapterIndex(Math.min(Math.max(i, 0), chapters.length - 1));
    setConsoleLines([]);
  }

  const print = (lines: string[]) => setConsoleLines((prev) => [...prev, ...lines]);

  const ctx: CommandContext = useMemo(
    () => ({
      print,
      goToChapter,
      setTheme: (t) => {
        const root = document.documentElement;
        const next = t === "toggle" ? (root.dataset.theme === "dark" ? "light" : "dark") : t;
        root.dataset.theme = next;
        saveTheme(next as "dark" | "light");
      },
      setMotion: (v) => setMotion((m) => (v === "toggle" ? !m : v)),
      reset: () => {
        document.documentElement.dataset.theme = "dark";
        saveTheme("dark");
        setMotion(true);
        goToChapter(0);
        print(["Terminal reset to defaults."]);
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const commands = useMemo(() => makeCommands(ctx), [ctx]);

  function handleFreeText() {
    const { index, text } = pickResponse(wittyPool, lastWitty);
    setLastWitty(index);
    print([text]);
  }

  const modeToggle = (
    <div className={styles.modeToggle}>
      <span className={styles.modeActive}>&gt;_ Read in Terminal</span>
      <button className={styles.modeInactive} onClick={() => print([articleRefusal])}>
        ¶ Read as Article
      </button>
    </div>
  );

  return (
    <TerminalWindow
      headerRight={modeToggle}
      onRedClick={() => print([closeMainRefusal])}
      className={styles.mainWindow}
    >
      <div className={styles.main}>
        <div className={styles.identity}>
          <PixelSprite size={8} />
          <div className={styles.identityInfo}>
            <div className={styles.name}>{identity.name}</div>
            <div className={styles.sub}>{identity.tagline}</div>
            <div className={styles.years}>{identity.years}</div>
          </div>
        </div>

        <div className={styles.headerDivider} />

        <div className={styles.tabs}>
          <span className={styles.tabsLabel}>Chapter:</span>
          {chapters.map((c, i) => (
            <button
              key={c.id}
              className={`${styles.tab} ${i === chapterIndex ? styles.tabActive : ""}`}
              onClick={() => goToChapter(i)}
            >
              {c.numeral}. {c.title}
            </button>
          ))}
        </div>

        <div className={styles.storyArea}>
          <StoryView
            player={player}
            onNextChapter={() => goToChapter(chapterIndex + 1)}
            onReopen={spawn}
            footer={
              consoleLines.length > 0 ? (
                <div className={styles.consoleLines} ref={consoleRef}>
                  {consoleLines.map((l, i) => (
                    <p key={i}>{l}</p>
                  ))}
                </div>
              ) : undefined
            }
          />
        </div>

        <div className={styles.commandArea}>
          <CommandBar
            commands={commands}
            onCommand={(c: Command) => c.run(ctx)}
            onFreeText={handleFreeText}
            onUnknown={(name) => print([unknownCommand(name)])}
          />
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
