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
