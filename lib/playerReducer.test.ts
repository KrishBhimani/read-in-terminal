import { describe, it, expect } from "vitest";
import type { StoryEvent, WindowSpec } from "./story";
import { createPlayerState, playerReducer, PlayerState } from "./playerReducer";

const img: WindowSpec = { kind: "image", title: "photo.png", src: "/x.png", alt: "x" };

const quote = (text: string): StoryEvent => ({ type: "quote", speaker: "@me", paragraphs: [text] });

function run(state: PlayerState, ...actions: Parameters<typeof playerReducer>[1][]) {
  return actions.reduce(playerReducer, state);
}

describe("playerReducer core", () => {
  it("starts streaming on a text event", () => {
    const s = createPlayerState([quote("hello brave new world")]);
    expect(s.status).toBe("streaming");
    expect(s.eventIndex).toBe(0);
    expect(s.wordsShown).toBe(0);
  });

  it("TICK reveals words and commits the event when exhausted", () => {
    let s = createPlayerState([quote("one two three"), quote("next")]);
    s = run(s, { type: "TICK" }, { type: "TICK" });
    expect(s.wordsShown).toBe(2);
    expect(s.eventIndex).toBe(0);
    s = run(s, { type: "TICK" });
    expect(s.eventIndex).toBe(1); // committed, moved to next event
    expect(s.wordsShown).toBe(0);
  });

  it("streams multi-paragraph quotes paragraph by paragraph", () => {
    let s = createPlayerState([
      { type: "quote", speaker: "@me", paragraphs: ["a b", "c"] },
      { type: "chapterEnd" },
    ]);
    s = run(s, { type: "TICK" }, { type: "TICK" });
    expect(s.paraIndex).toBe(1);
    expect(s.wordsShown).toBe(0);
    s = run(s, { type: "TICK" });
    expect(s.status).toBe("done");
  });

  it("instant events (divider, window) commit without ticks", () => {
    const s = createPlayerState([{ type: "divider" }, { type: "window", window: img }, quote("hi")]);
    expect(s.eventIndex).toBe(2); // skipped past both instants
    expect(s.pendingWindow).toEqual(img); // window side-effect queued
    expect(s.status).toBe("streaming");
  });

  it("WINDOW_CONSUMED clears pendingWindow", () => {
    let s = createPlayerState([{ type: "window", window: img }, quote("hi")]);
    s = run(s, { type: "WINDOW_CONSUMED" });
    expect(s.pendingWindow).toBeNull();
  });

  it("chapterEnd sets status done; empty script is done immediately", () => {
    expect(createPlayerState([{ type: "chapterEnd" }]).status).toBe("done");
    expect(createPlayerState([]).status).toBe("done");
  });

  it("LOAD_CHAPTER resets to a fresh chapter", () => {
    let s = createPlayerState([quote("one two")]);
    s = run(s, { type: "TICK" }, { type: "LOAD_CHAPTER", events: [quote("fresh")] });
    expect(s.eventIndex).toBe(0);
    expect(s.wordsShown).toBe(0);
    expect(s.status).toBe("streaming");
  });
});

describe("playerReducer interactions", () => {
  const spinner: StoryEvent = { type: "spinner", label: "Remembering...", durationMs: 800 };
  const choice: StoryEvent = { type: "choice", prompt: "Would you like to see this photo?", window: img };

  it("spinner waits for SPINNER_DONE", () => {
    let s = createPlayerState([spinner, quote("after")]);
    expect(s.status).toBe("spinner");
    s = run(s, { type: "TICK" });
    expect(s.status).toBe("spinner"); // ticks ignored while spinning
    s = run(s, { type: "SPINNER_DONE" });
    expect(s.status).toBe("streaming");
    expect(s.eventIndex).toBe(1);
  });

  it("FAST_FORWARD completes the current streaming event", () => {
    let s = createPlayerState([quote("a very long paragraph indeed"), quote("next")]);
    s = run(s, { type: "TICK" }, { type: "FAST_FORWARD" });
    expect(s.eventIndex).toBe(1);
  });

  it("SKIP_TO_END stops at a choice, not past it", () => {
    let s = createPlayerState([quote("one"), spinner, quote("two"), choice, quote("three")]);
    s = run(s, { type: "SKIP_TO_END" });
    expect(s.status).toBe("choice");
    expect(s.eventIndex).toBe(3);
  });

  it("SKIP_TO_END runs to done when no choice remains", () => {
    let s = createPlayerState([quote("one"), spinner, { type: "chapterEnd" }]);
    s = run(s, { type: "SKIP_TO_END" });
    expect(s.status).toBe("done");
  });

  it("CHOICE_NAV wraps selection both directions", () => {
    let s = createPlayerState([choice, { type: "chapterEnd" }]);
    s = run(s, { type: "CHOICE_NAV", dir: 1 });
    expect(s.choiceSelection).toBe(1);
    s = run(s, { type: "CHOICE_NAV", dir: 1 });
    expect(s.choiceSelection).toBe(0);
    s = run(s, { type: "CHOICE_NAV", dir: -1 });
    expect(s.choiceSelection).toBe(1);
  });

  it("selecting Yes queues the window and records opened", () => {
    let s = createPlayerState([choice, quote("after")]);
    s = run(s, { type: "CHOICE_SELECT", index: 0 });
    expect(s.pendingWindow).toEqual(img);
    expect(s.choiceResults[0]).toBe("opened");
    expect(s.eventIndex).toBe(1);
  });

  it("selecting Skip records skipped and queues nothing", () => {
    let s = createPlayerState([choice, quote("after")]);
    s = run(s, { type: "CHOICE_SELECT", index: 1 });
    expect(s.pendingWindow).toBeNull();
    expect(s.choiceResults[0]).toBe("skipped");
  });

  it("CHOICE_SELECT without index uses the highlighted option", () => {
    let s = createPlayerState([choice, quote("after")]);
    s = run(s, { type: "CHOICE_NAV", dir: 1 }, { type: "CHOICE_SELECT" });
    expect(s.choiceResults[0]).toBe("skipped");
  });
});
