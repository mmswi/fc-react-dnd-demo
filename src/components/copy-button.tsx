'use client'

import { useCallback, useState } from 'react'

const COPIED_FEEDBACK_MS = 1500

type Props = {
  code: string
}

export const CopyButton = ({ code }: Props) => {
  const [hasCopied, setHasCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code)
    setHasCopied(true)
    setTimeout(() => setHasCopied(false), COPIED_FEEDBACK_MS)
  }, [code])

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-md border border-zinc-200 px-2 py-1 font-mono text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
    >
      {hasCopied ? 'copied' : 'copy'}
    </button>
  )
}
