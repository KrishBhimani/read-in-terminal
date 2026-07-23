import type { ChapterScript } from "@/lib/story";

export const whatsNext: ChapterScript = {
  id: "whats-next",
  numeral: "VI",
  title: "What's next",
  events: [
    {
      type: "quote",
      speaker: "@me",
      paragraphs: ["[PLACEHOLDER] Where I want to go next, and the kind of team I want to build with."],
    },
    { type: "chapterEnd" },
  ],
};
