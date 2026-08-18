# CLAUDE.md

## What this is

The public demo site for [`fc-react-dnd`](https://www.npmjs.com/package/fc-react-dnd) — a
React drag-and-drop library with first-class tree support, zero runtime dependencies, ESM-only,
React 19+.

The site has one job: **show what the library does, and show why it is faster than the
alternative.** Every interactive example runs live, and **the exact source that powers it is
shown directly below it** — so a visitor can read the demo, watch it work, then read the code
that made it work without leaving the page or trusting a hand-copied snippet.

The comparison target is **dnd-kit**. The headline claim (from the library's own README) is a
render-count one: on a 24-row sortable list, fc-react-dnd re-renders 4 rows per drag where
dnd-kit re-renders all 24. The demo reproduces that side by side with a live per-row re-render
counter, so the number is something the visitor produces themselves rather than reads off a
table.

Deployed to **Vercel**.

## Stack

- **Next.js (App Router)** + **React 19** + **TypeScript strict**. App Router because the library
  is ESM-only with `'use client'` boundaries, and Vercel is the deploy target.
- **Tailwind** for styling (follow the Tailwind rules in `mihai-coding-standards` — no
  `transition-all`, compositor-only animation, no comments on `className` strings).
- **ESM only.** `"type": "module"` behavior; no CommonJS.
- **Node 22+** (the library requires it; local is Node 24).

### This site consumes the PUBLISHED package — this is the one thing not to get wrong

The library's own `playground/` (in the sibling `fc-react-dnd` repo) aliases every
`fc-react-dnd/*` import to the library **source** via a Vite alias, because it exists to test the
code under development. **This site is the opposite:** it is a demo of the *shipped* package, so
it installs `fc-react-dnd` from npm and imports it like any consumer would. No source alias, no
path remap to `../fc-react-dnd/src`. If a demo only works against source, it is not demonstrating
the thing people install.

Pin the exact published version in `package.json` (currently `0.1.0`) so the deployed demo and
the README's benchmarks describe the same code.

## Coding standards

**Follow `mihai-coding-standards` for all TypeScript/React work here** — naming that carries
intent, extracted named booleans, no bare literals in logic, `Props` for prop types, arrow
functions, named exports, callback props named `on<Event>` and grouped last, `import type`,
tree-shakeable `const` objects over enums/classes, no barrel files, DRY. When in doubt, invoke
the skill.

**Two framework-contract exceptions to the "named exports only" rule.** Next.js App Router
*requires* default exports for `app/**/page.tsx`, `layout.tsx`, `error.tsx`, `route.ts`, etc., and
dictates names like `metadata` and the `error.tsx` `reset` prop. These stay as Next.js spells
them — the standards already carve out "a prop/name set by a framework contract." Everything that
is *not* a framework-required file uses named exports as normal.

## The library's consumer contracts — the demo code MUST honor these

These are not style preferences; they are how the library is correctly used, and the demo is also
documentation-by-example. Getting one wrong makes a demo subtly janky or slow while every test
stays green. From the library README:

- **Client boundary.** Anything using the DnD hooks/components (`DndProvider`, `useSortable`,
  `useDraggable`, `useDroppable`, `useTreeDrop`, `DragOverlay`, sensors) needs `'use client'`.
  The pure maths modules — `fc-react-dnd/tree`, `fc-react-dnd/list`, `fc-react-dnd/collision`,
  `fc-react-dnd/types` — carry no `'use client'` and are safe in server components.
- **`items` and `canNest` must be referentially stable.** They key the projection memo. An inline
  `items={data.map(d => d.id)}` recomputes the projection once per subscriber per pointermove —
  green tests, dropped frames. Derive ids **once** with `useMemo`; a value already stable in state
  needs no memo; `canNest` comes from `useCallback` or module scope.
- **Pass the whole `style` object** from the hook (it carries `transform`, the settle
  `transition`, and `touch-action: none`). Spread it, then add your own visuals after:
  `style={{ ...style, opacity: isDragging ? 0.4 : 1 }}`.
- **Key lists by id, never by index** — every drag reorders the list.
- **`applySortEnd` / `applyTreeDrop` are pure.** Call them **inside** the state updater so they
  resolve against the queued state (`setItems(current => applySortEnd(current, event, getId))`).
  **Never deep-clone the returned tree** (`structuredClone`, JSON round-trip, recursive copy) —
  it relies on structural sharing; cloning throws that away and drops start to stutter as the
  tree grows.
- **Trees:** rows are measure-only and never move during a drag, so a tree needs a `DragOverlay`
  (the thing under the cursor) **and** an indicator (`TreeDropIndicator` or hand-drawn from
  `projection.indicator`). Each row needs `aria-level={row.depth + 1}` and
  `aria-posinset={row.index + 1}`; rows with children add `aria-expanded`.
- **Collapse during a drag:** expanding on hover is supported; **collapsing unmounts rows =
  removal = the drag cancels.** Track auto-expanded ids and restore them in
  `onDragEnd`/`onDragCancel`, never mid-drag.
- **dnd-kit baseline is pinned:** `@dnd-kit/core@6.3.1`, `@dnd-kit/sortable@10.0.0`,
  `@dnd-kit/utilities@3.2.2` — the versions the README benchmarks against. A comparison is only
  honest against a pinned target.

## Showing the source below each example

The defining UX of this site: live example on top, its real source below. The shown code must be
the code that actually ran — **one source of truth, never a hand-maintained copy** (this is the
DRY rule applied to the page itself). The intended mechanism: read the example component's own
file text at build/request time in a **server component** (`node:fs`) and syntax-highlight it
(build-time highlighter, e.g. Shiki — zero client JS, ESM, matches the library's performance
ethos), while a sibling **client** component (`'use client'`) runs the live demo from that same
file. Both point at one file path, so the demo and its printed source cannot drift.

The three examples to carry over from the playground (`../fc-react-dnd/playground/src`), rebuilt
for Next.js and the published package:

1. **Sortable list** — per-row re-render counter; drag re-renders only the dragged row + the rows
   it displaces. Includes the `DragOverlay` variant and the id-relative `onSortEnd` event panel.
2. **Tree** — nesting by horizontal position, drop-into vs drop-between, cycle prevention,
   un-nesting by dragging left, a locked node that refuses children, auto-expand-on-hover.
3. **Comparison** — the same 24-row list built with fc-react-dnd and with dnd-kit, identical
   re-render counters on every row, side by side. This is the page the whole site is built to earn.

## Commands

```bash
npm run dev        # local dev server
npm run build      # production build (must pass before deploy)
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

Run `build` + `typecheck` before considering a change done — Vercel builds from the same command.
