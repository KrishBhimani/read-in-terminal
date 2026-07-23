"use client";

import { useEffect, useReducer, useRef } from "react";
import { createPlayerState, playerReducer } from "@/lib/playerReducer";
import { chapters } from "@/content/chapters";
import { useWindows } from "@/components/Desktop";

const WORD_MS = 45;
const DOUBLE_FF_MS = 600;

export function useStoryPlayer(chapterIndex: number, motion: boolean) {
  const [state, dispatch] = useReducer(
    playerReducer,
    chapters[chapterIndex].events,
    createPlayerState
  );
  const { spawn } = useWindows();
  const lastFF = useRef(0);

  // Chapter switch resets the script.
  useEffect(() => {
    dispatch({ type: "LOAD_CHAPTER", events: chapters[chapterIndex].events });
  }, [chapterIndex]);

  // Streaming tick.
  useEffect(() => {
    if (state.status !== "streaming" || !motion) return;
    const id = setInterval(() => dispatch({ type: "TICK" }), WORD_MS);
    return () => clearInterval(id);
  }, [state.status, motion]);

  // Spinner timer.
  useEffect(() => {
    if (state.status !== "spinner" || !motion) return;
    const e = state.events[state.eventIndex];
    if (e.type !== "spinner") return;
    const id = setTimeout(() => dispatch({ type: "SPINNER_DONE" }), e.durationMs);
    return () => clearTimeout(id);
  }, [state.status, state.eventIndex, state.events, motion]);

  // Motion off → render instantly (stops at choices, which stay interactive).
  useEffect(() => {
    if (!motion && (state.status === "streaming" || state.status === "spinner"))
      dispatch({ type: "SKIP_TO_END" });
  }, [motion, state.status]);

  // Consume queued window spawns.
  useEffect(() => {
    if (state.pendingWindow) {
      spawn(state.pendingWindow);
      dispatch({ type: "WINDOW_CONSUMED" });
    }
  }, [state.pendingWindow, spawn]);

  function fastForward() {
    const now = Date.now();
    dispatch({ type: now - lastFF.current < DOUBLE_FF_MS ? "SKIP_TO_END" : "FAST_FORWARD" });
    lastFF.current = now;
  }

  return {
    state,
    fastForward,
    choiceNav: (dir: 1 | -1) => dispatch({ type: "CHOICE_NAV", dir }),
    choiceSelect: (index?: 0 | 1) => dispatch({ type: "CHOICE_SELECT", index }),
  };
}

export type StoryPlayerApi = ReturnType<typeof useStoryPlayer>;
