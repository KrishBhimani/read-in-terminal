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

/** One command invocation: the echoed input plus its output lines. */
type ConsoleEntry = { input: string; lines: string[] };

export default function MainTerminal() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [motion, setMotionState] = useState(true);
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([]);
  const [lastWitty, setLastWitty] = useState<number | null>(null);
  const player = useStoryPlayer(chapterIndex, motion);
  const { spawn } = useWindows();
  const consoleRef = useRef<HTMLDivElement>(null);
  // While a command runs, its printed lines collect here instead of
  // becoming standalone entries.
  const printBuffer = useRef<string[] | null>(null);

  // On new command output, scroll the story area fully to the bottom —
  // not just to the console block, which would leave anything below it
  // (like the next-chapter link) hidden under the fold.
  useEffect(() => {
    const scroller = consoleRef.current?.parentElement;
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }, [consoleEntries]);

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
    setConsoleEntries([]);
  }

  function print(lines: string[]) {
    if (printBuffer.current) printBuffer.current.push(...lines);
    else setConsoleEntries((prev) => [...prev, { input: "", lines }]);
  }

  /** Run something that may print, and group its output under the echoed input. */
  function execute(input: string, run: () => void) {
    printBuffer.current = [];
    run();
    const lines = printBuffer.current;
    printBuffer.current = null;
    setConsoleEntries((prev) => [...prev, { input, lines }]);
  }

  const ctx: CommandContext = useMemo(
    () => ({
      print,
      goToChapter,
      setTheme: (t) => {
        const root = document.documentElement;
        const next = t === "toggle" ? (root.dataset.theme === "dark" ? "light" : "dark") : t;
        root.dataset.theme = next;
        saveTheme(next as "dark" | "light");
        print([`Theme: ${next}`]);
      },
      setMotion: (v) =>
        setMotionState((m) => {
          const next = v === "toggle" ? !m : v;
          saveMotion(next);
          print([`Typing animations: ${next ? "on" : "off"}`]);
          return next;
        }),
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

  function handleFreeText(text: string) {
    const picked = pickResponse(wittyPool, lastWitty);
    setLastWitty(picked.index);
    execute(text, () => print([picked.text]));
  }

  const modeToggle = (
    <div className={styles.modeToggle}>
      <span className={styles.modeActive}>&gt;_ Read in Terminal</span>
      <button className={styles.modeInactive} onClick={() => print([articleRefusal])}>
        ¶ Read as Article
      </button>
    </div>
  );

  const consoleFooter =
    consoleEntries.length > 0 ? (
      <div className={styles.console} ref={consoleRef}>
        {consoleEntries.map((entry, i) => (
          <div key={i} className={styles.consoleEntry}>
            {entry.input && (
              <p className={styles.consoleInput}>
                <span className={styles.consoleMarker}>&gt;</span>{" "}
                {entry.input.startsWith("/") ? (
                  <span className={styles.consoleCmd}>{entry.input}</span>
                ) : (
                  <span className={styles.consoleFreeText}>{entry.input}</span>
                )}
              </p>
            )}
            {entry.lines.map((line, j) => (
              <p key={j} className={styles.consoleOutLine}>
                {j === 0 && entry.input ? (
                  <>
                    <span className={styles.consoleElbow}>└</span> {line}
                  </>
                ) : (
                  <span className={styles.consoleOutCont}>{line}</span>
                )}
              </p>
            ))}
          </div>
        ))}
      </div>
    ) : undefined;

  return (
    <TerminalWindow
      headerRight={modeToggle}
      onRedClick={() => print([closeMainRefusal])}
      className={styles.mainWindow}
    >
      <div className={styles.main}>
        <div className={styles.identity}>
          <PixelSprite />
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
            footer={consoleFooter}
          />
        </div>

        <div className={styles.commandArea}>
          <CommandBar
            commands={commands}
            onCommand={(c: Command) => execute(`/${c.name}`, () => c.run(ctx))}
            onFreeText={handleFreeText}
            onUnknown={(name) => execute(`/${name}`, () => print([unknownCommand(name)]))}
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
