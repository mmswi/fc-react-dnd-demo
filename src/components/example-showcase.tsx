import type { ReactNode } from 'react'
import { Source } from './source'

type SourceRef = {
  file: string
  title?: string
}

type Props = {
  heading: string
  intro?: ReactNode
  /** The files whose source is shown below the live preview — usually just the example itself. */
  sources: readonly SourceRef[]
  /** The live example, a client component. */
  children: ReactNode
}

/**
 * The page unit of this site: a live example on top, the exact source that powers it below.
 *
 * The preview canvas stays light in both colour schemes so the examples — styled with plain inline
 * colours, the way the README shows them — always sit on a stable background instead of fighting a
 * dark surface.
 */
export const ExampleShowcase = ({ heading, intro, sources, children }: Props) => (
  <section className="flex flex-col gap-5">
    <div className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {heading}
      </h2>
      {intro ? <div className="max-w-2xl text-zinc-600 dark:text-zinc-400">{intro}</div> : null}
    </div>

    <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800">
      {children}
    </div>

    <div className="flex flex-col gap-4">
      {sources.map((source) => (
        <Source key={source.file} file={source.file} title={source.title} />
      ))}
    </div>
  </section>
)
