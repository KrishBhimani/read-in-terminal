import type { WindowSpec } from "@/lib/story";

export const samplePhoto: WindowSpec = {
  kind: "image",
  title: "photo.png",
  src: "/photos/placeholder.svg",
  alt: "[PLACEHOLDER] A photo from the story",
};

export const sampleSlack: WindowSpec = {
  kind: "slack",
  title: "Slack message",
  author: "[PLACEHOLDER] Your Name",
  avatar: "/photos/placeholder.svg",
  time: "6:04 PM",
  body: [
    { kind: "paragraph", text: "[PLACEHOLDER] I shipped a thing today: *my first real project*." },
    { kind: "bullets", items: ["It works", "It has tests", "Nobody asked for it"] },
    { kind: "link", label: "Code is here: https://github.com/", href: "https://github.com/" },
    { kind: "reactions", reactions: [{ emoji: "\u{1F389}", count: 3 }, { emoji: "❤️", count: 1 }] },
  ],
};
