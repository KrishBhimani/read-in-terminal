# Terminal Portfolio

A portfolio website styled as a Claude Code-like terminal, inspired by
[The Making of Claude Code](https://www.anthropic.com/features/making-of-claude-code).

## Develop

    npm install
    npm run dev        # http://localhost:3000
    npm run test       # unit tests (reducers, command parsing)
    npm run typecheck

## Build & deploy

    npm run build      # static site in out/

Deploy `out/` to any static host (Vercel, Netlify, GitHub Pages).

## Edit the story

See [`content/README.md`](content/README.md). All text, chapters, photos,
commands, and jokes live in `content/` — no component code involved.
