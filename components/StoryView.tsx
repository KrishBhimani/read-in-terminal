"use client";

import { useEffect, useRef } from "react";
import type { StoryEvent, WindowSpec } from "@/lib/story";
import { paragraphsOf, words } from "@/lib/story";
import Spinner from "./Spinner";
import type { StoryPlayerApi } from "@/hooks/useStoryPlayer";
import styles from "./StoryView.module.css";

type Props = {
  player: StoryPlayerApi;
  onNextChapter: () => void;
  onReopen: (spec: WindowSpec) => void;
};

function Committed({ e, result, onReopen }: {
  e: StoryEvent;
  result?: "opened" | "skipped";
  onReopen: (spec: WindowSpec) => void;
}) {
  switch (e.type) {
    case "quote":
      return (
        <div>
          <div className={styles.quoteHead}>
            <span className={styles.bullet}>●</span>
            <span className={styles.speaker}>{e.speaker}</span>
            {e.role && <span className={styles.role}>— {e.role}</span>}
          </div>
          {e.paragraphs.map((p, i) => (
            <p key={i} className={styles.para}>{p}</p>
          ))}
        </div>
      );
    case "narration":
      return <p className={`${styles.para} ${styles.narration}`}>{e.text}</p>;
    case "divider":
      return <hr className={styles.divider} />;
    case "window":
      return <OpenLine spec={e.window} onReopen={onReopen} />;
    case "choice":
      return result === "opened" ? <OpenLine spec={e.window} onReopen={onReopen} /> : null;
    default:
      return null; // spinner, chapterEnd render nothing once passed
  }
}

function OpenLine({ spec, onReopen }: { spec: WindowSpec; onReopen: (s: WindowSpec) => void }) {
  return (
    <div className={styles.openLine}>
      <span className={styles.openDot}>●</span>
      <span>Open({spec.title})</span>
      <span>—</span>
      <button
        className={styles.openLink}
        onClick={(e) => {
          e.stopPropagation();
          onReopen(spec);
        }}
      >
        Open ↗
      </button>
    </div>
  );
}

function InFlight({ player }: { player: StoryPlayerApi }) {
  const { state } = player;
  const e = state.events[state.eventIndex];
  if (!e) return null;

  if (state.status === "spinner" && e.type === "spinner")
    return <Spinner label={e.label} animate />;

  if (state.status === "choice" && e.type === "choice")
    return (
      <div className={styles.choice}>
        <p className={styles.choicePrompt}>{e.prompt}</p>
        {["1. Yes, show me", "2. Skip"].map((label, i) => (
          <div
            key={i}
            className={`${styles.option} ${state.choiceSelection === i ? "" : styles.optionInactive}`}
            onClick={(ev) => {
              ev.stopPropagation();
              player.choiceSelect(i as 0 | 1);
            }}
          >
            <span className={styles.marker}>{state.choiceSelection === i ? "❯" : ""}</span>
            <span>{label}</span>
          </div>
        ))}
        <p className={styles.choiceHint}>1/2 or Enter to select · ↑/↓ to navigate · Esc to skip</p>
      </div>
    );

  if (state.status === "streaming" && (e.type === "quote" || e.type === "narration")) {
    const paras = paragraphsOf(e);
    const visible = paras
      .slice(0, state.paraIndex + 1)
      .map((p, i) =>
        i < state.paraIndex ? p : words(p).slice(0, state.wordsShown).join(" ")
      );
    if (e.type === "narration")
      return <p className={`${styles.para} ${styles.narration}`}>{visible[0]}</p>;
    return (
      <div>
        <div className={styles.quoteHead}>
          <span className={styles.bullet}>●</span>
          <span className={styles.speaker}>{e.speaker}</span>
          {e.role && <span className={styles.role}>— {e.role}</span>}
        </div>
        {visible.map((p, i) => (
          <p key={i} className={styles.para}>{p}</p>
        ))}
      </div>
    );
  }

  return null;
}

export default function StoryView({ player, onNextChapter, onReopen }: Props) {
  const { state } = player;
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  });

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
  }

  function handleKey(e: React.KeyboardEvent) {
    if (state.status === "choice") {
      if (e.key === "ArrowDown") player.choiceNav(1);
      else if (e.key === "ArrowUp") player.choiceNav(-1);
      else if (e.key === "Enter") player.choiceSelect();
      else if (e.key === "1") player.choiceSelect(0);
      else if (e.key === "2") player.choiceSelect(1);
      else if (e.key === "Escape") player.choiceSelect(1);
      else return;
      e.preventDefault();
    } else if (e.key === " " || e.key === "Enter") {
      player.fastForward();
      e.preventDefault();
    }
  }

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className={styles.story}
      style={{ outline: "none", overflowY: "auto", height: "100%" }}
      tabIndex={0}
      onKeyDown={handleKey}
      onClick={() => state.status !== "choice" && player.fastForward()}
    >
      {state.events.slice(0, state.eventIndex).map((e, i) => (
        <Committed key={i} e={e} result={state.choiceResults[i]} onReopen={onReopen} />
      ))}
      <InFlight player={player} />
      {state.status === "done" && (
        <button
          className={styles.nextChapter}
          onClick={(e) => {
            e.stopPropagation();
            onNextChapter();
          }}
        >
          Next chapter →
        </button>
      )}
    </div>
  );
}
