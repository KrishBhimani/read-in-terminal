import type { ChapterScript } from "@/lib/story";

export const contact: ChapterScript = {
  id: "contact",
  numeral: "VII",
  title: "Contact",
  events: [
    {
      type: "narration",
      text: "[PLACEHOLDER] Email: you@example.com · GitHub: github.com/you · LinkedIn: linkedin.com/in/you",
    },
    {
      type: "quote",
      speaker: "@me",
      paragraphs: ["[PLACEHOLDER] A short closing line inviting people to reach out. Or type /hire-me."],
    },
    { type: "chapterEnd" },
  ],
};
