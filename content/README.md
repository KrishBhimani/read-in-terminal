# Editing your story

Everything a visitor reads lives in this folder. You never need to touch `components/` or `lib/`.

| File | What it controls |
|---|---|
| `identity.ts` | Name, tagline, years in the terminal header |
| `chapters/01-…07-….ts` | The story. Each chapter is a list of events (see below) |
| `windows.ts` | Reusable photo / Slack-message windows referenced by chapters |
| `responses.ts` | Witty replies to free text, the article-mode & close-button refusals |
| `commandDefs.ts` | Slash commands and what they print/do |

## Event types (in `chapters/*.ts`)

- `{ type: "quote", speaker: "@you", role?: "…", paragraphs: ["…"] }` — a speaker block
- `{ type: "narration", text: "…" }` — un-attributed line
- `{ type: "divider" }` — horizontal rule
- `{ type: "spinner", label: "Doing something…", durationMs: 1200 }` — loading animation
- `{ type: "choice", prompt: "See this?", window: someWindow }` — Yes/Skip prompt
- `{ type: "window", window: someWindow }` — opens a window automatically
- `{ type: "chapterEnd" }` — must be the last event of every chapter

Add photos to `public/photos/` and reference them from `windows.ts`.
Search for `[PLACEHOLDER]` across this folder to find everything awaiting real content.

Run `npm run typecheck` after editing — typos in event shapes fail loudly here instead of breaking the site.
