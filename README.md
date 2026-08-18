# fc-react-dnd demo

The demo site for [`fc-react-dnd`](https://www.npmjs.com/package/fc-react-dnd) — a React
drag-and-drop library with first-class tree support, zero runtime dependencies, ESM-only,
React 19+.

Every example runs live, and **the exact source that powers it is shown directly below it** —
read from the same file the demo is rendered from, so the code you read is the code that ran.

## The demos

- **Sortable list** — the idiomatic base case: objects in state, ids derived once, `applySortEnd`.
- **Tree** — the flagship: drop-into vs drop-between, depth from horizontal position, cycles made
  unrepresentable, un-nesting by dragging left, a node that refuses children, auto-expand-on-hover,
  and a live projection panel showing the resolved `{ parentId, index, depth, mode }`.
- **vs dnd-kit** — the same 24-row list built with both libraries, with a per-row re-render counter
  on each. fc-react-dnd re-renders only the rows that move; dnd-kit re-renders the whole list.

This site consumes the **published** `fc-react-dnd` from npm — not a source alias — so it
demonstrates the package people actually install.

## Stack

[Next.js](https://nextjs.org) (App Router) · React 19 · TypeScript · [Tailwind v4](https://tailwindcss.com) ·
[Shiki](https://shiki.style) for build-time source highlighting. Tooling: [Bun](https://bun.sh)
(package manager + runner) and [Biome](https://biomejs.dev) (lint + format).

## Develop

```bash
bun install
bun run dev        # http://localhost:3000
bun run check      # biome: format + lint + organize imports
bun run typecheck  # tsc --noEmit
bun run build      # production build
```

Deployed on [Vercel](https://vercel.com).

## License

MIT © Mihai Marinescu
