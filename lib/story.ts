export type SlackBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "numbered"; items: string[] }
  | { kind: "link"; label: string; href: string }
  | { kind: "video" }
  | { kind: "reactions"; reactions: { emoji: string; count: number }[] };

export type WindowSpec =
  | { kind: "image"; title: string; src: string; alt: string }
  | { kind: "slack"; title: string; author: string; avatar: string; time: string; body: SlackBlock[] };

export type StoryEvent =
  | { type: "quote"; speaker: string; role?: string; paragraphs: string[] }
  | { type: "narration"; text: string }
  | { type: "divider" }
  | { type: "spinner"; label: string; durationMs: number }
  | { type: "choice"; prompt: string; window: WindowSpec }
  | { type: "window"; window: WindowSpec }
  | { type: "chapterEnd" };

export type ChapterScript = {
  id: string;
  numeral: string;
  title: string;
  events: StoryEvent[];
};

export function words(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

export function paragraphsOf(e: StoryEvent): string[] {
  if (e.type === "quote") return e.paragraphs;
  if (e.type === "narration") return [e.text];
  return [];
}
