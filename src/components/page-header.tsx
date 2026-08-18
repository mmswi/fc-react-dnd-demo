import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: string
  lead: ReactNode
}

export const PageHeader = ({ eyebrow, title, lead }: Props) => (
  <div className="mb-10 flex flex-col gap-3 border-b border-zinc-200 pb-8 dark:border-zinc-800">
    <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
      {eyebrow}
    </span>
    <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
      {title}
    </h1>
    <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{lead}</p>
  </div>
)
