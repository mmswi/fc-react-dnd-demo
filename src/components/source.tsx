import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { getHighlighter, SHIKI_DARK_THEME, SHIKI_LANG, SHIKI_LIGHT_THEME } from '@/lib/highlighter'
import { CodeBlock } from './code-block'

/**
 * Every shown source lives here. Keeping the base folder a static literal is what lets Turbopack
 * trace just this directory into the build instead of the whole project — a fully dynamic
 * `path.join(process.cwd(), file)` pulls in everything, `public/` included.
 */
const EXAMPLES_DIR = 'src/examples'

type Props = {
  /** Path relative to `src/examples`, e.g. `sortable-list-example.tsx`. */
  file: string
  title?: string
}

/**
 * Renders an example's source, highlighted, as the code panel beneath its live demo.
 *
 * The file it reads is the same one the live example is rendered from, so the code shown and the
 * code running are one source of truth — a hand-copied snippet is the drift this avoids. Reading
 * happens in this server component at build time (the pages are static), so the highlighted markup
 * is baked into the page and no file is read at request time.
 */
export const Source = async ({ file, title }: Props) => {
  const code = await readFile(path.join(process.cwd(), EXAMPLES_DIR, file), 'utf8')
  const highlighter = await getHighlighter()

  const html = highlighter.codeToHtml(code, {
    lang: SHIKI_LANG,
    themes: { light: SHIKI_LIGHT_THEME, dark: SHIKI_DARK_THEME },
    defaultColor: 'light',
  })

  return <CodeBlock title={title ?? `${EXAMPLES_DIR}/${file}`} code={code} html={html} />
}
