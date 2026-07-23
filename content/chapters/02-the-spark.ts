import type { ChapterScript } from "@/lib/story";
import { sampleSlack } from "@/content/windows";

export const theSpark: ChapterScript = {
  id: "the-spark",
  numeral: "II",
  title: "The spark",
  events: [
    {
      type: "quote",
      speaker: "@me",
      paragraphs: [
        "[PLACEHOLDER] The first project that made programming feel like a superpower rather than homework.",
      ],
    },
    { type: "choice", prompt: "Would you like to see the Slack message?", window: sampleSlack },
    {
      type: "narration",
      text: "[PLACEHOLDER] What happened after I showed it to people.",
    },
    { type: "chapterEnd" },
  ],
};
