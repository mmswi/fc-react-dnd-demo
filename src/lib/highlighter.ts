import type { Highlighter } from 'shiki'
import { createHighlighter } from 'shiki'

/**
 * One Shiki highlighter per process, cached on `globalThis`.
 *
 * Loading the themes and the TextMate grammar is the whole cost of Shiki, and it is pure setup —
 * so it happens once and every source panel on every page reuses it, rather than paying it per
 * render. Caching on `globalThis` (not a module const) survives Next's dev hot-reload instead of
 * leaking a new highlighter each reload — the same singleton pattern a DB pool uses on the server.
 */

export const SHIKI_LIGHT_THEME = 'github-light'
export const SHIKI_DARK_THEME = 'github-dark'
export const SHIKI_LANG = 'tsx'

type HighlighterGlobal = { fcDndHighlighter?: Promise<Highlighter> }
const globalForHighlighter = globalThis as unknown as HighlighterGlobal

export const getHighlighter = (): Promise<Highlighter> =>
  (globalForHighlighter.fcDndHighlighter ??= createHighlighter({
    themes: [SHIKI_LIGHT_THEME, SHIKI_DARK_THEME],
    langs: [SHIKI_LANG],
  }))
