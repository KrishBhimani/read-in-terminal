import type { StoryEvent, WindowSpec } from "./story";
import { paragraphsOf, words } from "./story";

export type PlayerStatus = "streaming" | "spinner" | "choice" | "done";

export type PlayerState = {
  events: StoryEvent[];
  eventIndex: number;
  paraIndex: number;
  wordsShown: number;
  status: PlayerStatus;
  choiceSelection: 0 | 1;
  choiceResults: Record<number, "opened" | "skipped">;
  pendingWindow: WindowSpec | null;
};

export type PlayerAction =
  | { type: "TICK"; words?: number }
  | { type: "SPINNER_DONE" }
  | { type: "FAST_FORWARD" }
  | { type: "SKIP_TO_END" }
  | { type: "CHOICE_NAV"; dir: 1 | -1 }
  | { type: "CHOICE_SELECT"; index?: 0 | 1 }
  | { type: "LOAD_CHAPTER"; events: StoryEvent[] }
  | { type: "WINDOW_CONSUMED" };

/** Enter the event at state.eventIndex: process instant events, set status. */
function enter(state: PlayerState): PlayerState {
  const e = state.events[state.eventIndex];
  if (!e || e.type === "chapterEnd") return { ...state, status: "done" };
  if (e.type === "divider") return enter({ ...state, eventIndex: state.eventIndex + 1 });
  if (e.type === "window")
    return enter({ ...state, pendingWindow: e.window, eventIndex: state.eventIndex + 1 });
  if (e.type === "spinner") return { ...state, status: "spinner" };
  if (e.type === "choice") return { ...state, status: "choice", choiceSelection: 0 };
  return { ...state, status: "streaming", paraIndex: 0, wordsShown: 0 };
}

function advance(state: PlayerState): PlayerState {
  return enter({ ...state, eventIndex: state.eventIndex + 1, paraIndex: 0, wordsShown: 0 });
}

export function createPlayerState(events: StoryEvent[]): PlayerState {
  return enter({
    events,
    eventIndex: 0,
    paraIndex: 0,
    wordsShown: 0,
    status: "streaming",
    choiceSelection: 0,
    choiceResults: {},
    pendingWindow: null,
  });
}

export function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case "TICK": {
      if (state.status !== "streaming") return state;
      const paras = paragraphsOf(state.events[state.eventIndex]);
      const total = words(paras[state.paraIndex] ?? "").length;
      const shown = state.wordsShown + (action.words ?? 1);
      if (shown < total) return { ...state, wordsShown: shown };
      if (state.paraIndex + 1 < paras.length)
        return { ...state, paraIndex: state.paraIndex + 1, wordsShown: 0 };
      return advance(state);
    }
    case "SPINNER_DONE":
      return state.status === "spinner" ? advance(state) : state;
    case "FAST_FORWARD":
      if (state.status === "streaming" || state.status === "spinner") return advance(state);
      return state;
    case "SKIP_TO_END": {
      let s = state;
      while (s.status === "streaming" || s.status === "spinner") s = advance(s);
      return s;
    }
    case "CHOICE_NAV": {
      if (state.status !== "choice") return state;
      const sel = (state.choiceSelection + action.dir + 2) % 2;
      return { ...state, choiceSelection: sel as 0 | 1 };
    }
    case "CHOICE_SELECT": {
      if (state.status !== "choice") return state;
      const e = state.events[state.eventIndex];
      if (e.type !== "choice") return state;
      const idx = action.index ?? state.choiceSelection;
      return advance({
        ...state,
        choiceResults: { ...state.choiceResults, [state.eventIndex]: idx === 0 ? "opened" : "skipped" },
        pendingWindow: idx === 0 ? e.window : state.pendingWindow,
      });
    }
    case "LOAD_CHAPTER":
      return createPlayerState(action.events);
    case "WINDOW_CONSUMED":
      return { ...state, pendingWindow: null };
  }
}
