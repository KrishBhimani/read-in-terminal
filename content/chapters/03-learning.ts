import type { ChapterScript } from "@/lib/story";

export const learning: ChapterScript = {
  id: "learning",
  numeral: "III",
  title: "Learning",
  events: [
    {
      type: "quote",
      speaker: "@me",
      role: "[PLACEHOLDER] student of the craft",
      paragraphs: [
        "[PLACEHOLDER] Where and how I learned: courses, mentors, late nights, the skills that stuck.",
      ],
    },
    { type: "spinner", label: "Absorbing documentation...", durationMs: 1200 },
    {
      type: "narration",
      text: "[PLACEHOLDER] The stack I gravitate to and why.",
    },
    { type: "chapterEnd" },
  ],
};
