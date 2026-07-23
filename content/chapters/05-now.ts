import type { ChapterScript } from "@/lib/story";

export const now: ChapterScript = {
  id: "now",
  numeral: "V",
  title: "Now",
  events: [
    {
      type: "quote",
      speaker: "@me",
      paragraphs: ["[PLACEHOLDER] What I'm working on right now and what a normal week looks like."],
    },
    { type: "spinner", label: "Checking current status...", durationMs: 1000 },
    { type: "chapterEnd" },
  ],
};
