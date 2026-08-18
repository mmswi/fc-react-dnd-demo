import { CopyButton } from './copy-button'

type Props = {
  title: string
  code: string
  html: string
}

/**
 * A titled panel wrapping Shiki's pre-highlighted markup.
 *
 * `html` is trusted: it comes from our own Shiki highlighter over a source file in this repo, not
 * from user input, so `dangerouslySetInnerHTML` is the intended way to hand Shiki's output to the
 * DOM. `code` is the same file's raw text, kept for the copy button so what you copy is the source,
 * not the highlighted spans.
 */
export const CodeBlock = ({ title, code, html }: Props) => (
  <figure className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#0d1117]">
    <figcaption className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900/60">
      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{title}</span>
      <CopyButton code={code} />
    </figcaption>
    <div
      className="max-h-128 overflow-auto p-4 text-[13px] leading-relaxed [&_pre]:bg-transparent!"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted output from our own Shiki highlighter over a repo source file, never user input
      dangerouslySetInnerHTML={{ __html: html }}
    />
  </figure>
)
