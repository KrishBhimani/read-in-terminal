# read-in-terminal

![Demo — streaming story, photo prompt, draggable windows, slash commands](.github/assets/demo.gif)

Tell any story as a Claude Code-style terminal. Your narrative streams in word-by-word inside a macOS-style terminal window — with chapter tabs, Claude Code-style spinners, interactive "want to see this photo?" prompts that spawn draggable popup windows, a working slash-command bar, and witty replies when visitors try to chat with it.

A loving recreation of the "Read in Terminal" mode from Anthropic's
[The Making of Claude Code](https://www.anthropic.com/features/making-of-claude-code). Use it as a portfolio, a project retrospective, a team story, a changelog — anything worth telling as a story.

## Features

- **Story chapters** — your journey told as an oral history across seven tabs (`I. Origins` → `VII. Contact`), streamed word-by-word with skip-on-click
- **Interactive artifacts** — choice prompts (`1. Yes, show me / 2. Skip`) that open draggable, closable popup windows: photo viewers and fake Slack messages
- **Slash commands** — `/help`, `/whoami`, `/skills`, `/projects`, `/hire-me`, `/sudo`, `/theme`, `/reset`, plus easter eggs; autocomplete popup, Claude Code-style `> /cmd └ output` transcript
- **Witty free-text replies** — typing anything else gets a rotating sarcastic response (never the same twice in a row)
- **Dark/light themes** — persisted in localStorage, no flash on reload; respects `prefers-reduced-motion`
- **Content as data** — the entire story lives in typed TypeScript files under `content/`; rewrite your story without touching a component
- **Zero backend** — fully static export, deployable anywhere

## Quickstart

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run test       # unit tests (story engine, command parser, window manager)
npm run typecheck  # strict TypeScript — also validates your story content
npm run build      # static site in out/
```

## Make it yours

All content lives in [`content/`](content/README.md) — identity, chapters, photos, Slack mockups, commands, and jokes. The short version:

1. Edit `content/identity.ts` (name, tagline, years).
2. Write your chapters in `content/chapters/*.ts` as event scripts — quotes, narration, spinners, choice prompts, windows. Search `[PLACEHOLDER]` to find everything awaiting real content.
3. Drop images into `public/photos/` and reference them from `content/windows.ts`.
4. Tune `content/commandDefs.ts` and `content/responses.ts` for your own commands and humor.
5. Swap the pixel mascot in `components/PixelSprite.tsx` for one of your own (it's just a list of SVG rects).

`npm run typecheck` after editing — malformed content fails the build, not the visitor.

## Architecture

- **Next.js (App Router), static export** — no server code
- **Pure reducers** (`lib/playerReducer.ts`, `lib/windowsReducer.ts`) hold all the logic and are unit-tested with Vitest; React components just render their state
- **CSS Modules + CSS variables** — no UI framework; the palette and metrics were measured from the original site

## Deploy

`npm run build` produces a fully static site in `out/` — deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Attribution & disclaimers

- The design is an homage to Anthropic's [The Making of Claude Code](https://www.anthropic.com/features/making-of-claude-code). This project is not affiliated with or endorsed by Anthropic.
- The default pixel mascot ("Clawd") is Anthropic's Claude Code mascot, included as a placeholder for fidelity — **replace it with your own creature before shipping your portfolio** (`components/PixelSprite.tsx`).
- `npm audit` currently reports vulnerabilities in `postcss`/`sharp` — these are transitive dependencies bundled inside Next.js, awaiting an upstream release. Neither is exercised by the static-export build (`images.unoptimized`).

## License

[MIT](LICENSE)
