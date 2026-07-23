import type { ChapterScript } from "@/lib/story";
import { samplePhoto } from "@/content/windows";

export const origins: ChapterScript = {
  id: "origins",
  numeral: "I",
  title: "Origins",
  events: [
    {
      type: "quote",
      speaker: "@me",
      role: "[PLACEHOLDER] the protagonist",
      paragraphs: [
        "[PLACEHOLDER] How it started: the first computer I ever touched, and what I broke on it within the hour.",
        "[PLACEHOLDER] A second paragraph about what pulled me toward building things.",
      ],
    },
    { type: "spinner", label: "Booting up childhood memories...", durationMs: 1400 },
    {
      type: "narration",
      text: "[PLACEHOLDER] A narrator line that bridges into the first photo of the story.",
    },
    { type: "divider" },
    { type: "choice", prompt: "Would you like to see this photo?", window: samplePhoto },
    {
      type: "quote",
      speaker: "@me",
      paragraphs: ["[PLACEHOLDER] What that moment taught me, in one honest paragraph."],
    },
    { type: "chapterEnd" },
  ],
};
