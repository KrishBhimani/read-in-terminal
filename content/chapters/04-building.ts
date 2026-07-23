import type { ChapterScript } from "@/lib/story";
import { samplePhoto } from "@/content/windows";

export const building: ChapterScript = {
  id: "building",
  numeral: "IV",
  title: "Building",
  events: [
    {
      type: "quote",
      speaker: "@me",
      role: "[PLACEHOLDER] builder",
      paragraphs: [
        "[PLACEHOLDER] Flagship project #1: the problem, the approach, the result.",
        "[PLACEHOLDER] Flagship project #2: the one that almost defeated me.",
      ],
    },
    { type: "choice", prompt: "Want to see it in action?", window: samplePhoto },
    { type: "divider" },
    {
      type: "narration",
      text: "[PLACEHOLDER] Links and numbers that prove the projects are real.",
    },
    { type: "chapterEnd" },
  ],
};
