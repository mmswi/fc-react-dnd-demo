import { useEffect, useRef } from 'react'

/**
 * Counts **commits** of the row it lives in, from an effect with no dependency array.
 *
 * Deliberately not a counter in the component body: when a parent re-renders, React can run a body
 * and discard its output, so a body counter ticks for a render that committed nothing. Counting in
 * an effect means the number is real re-renders the browser paid for — the exact claim the
 * comparison page makes.
 */
export const useCommitCounter = (): number => {
  const commits = useRef(0)
  useEffect(() => {
    commits.current += 1
  })
  return commits.current
}

type Props = {
  count: number
}

export const CommitBadge = ({ count }: Props) => (
  <span
    style={{
      marginLeft: 'auto',
      fontVariantNumeric: 'tabular-nums',
      fontSize: 12,
      color: count > 0 ? '#b45309' : '#64748b',
      background: '#f1f5f9',
      borderRadius: 4,
      padding: '1px 6px',
    }}
    title="How many times React has re-rendered this row since the counters were last reset"
  >
    {count}
  </span>
)
