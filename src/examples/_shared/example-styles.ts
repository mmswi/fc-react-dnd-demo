import type { CSSProperties } from 'react'

/**
 * Plain inline styles for the example rows, kept out of Tailwind on purpose.
 *
 * The source of these examples is shown to the reader as "how you use the library", so it stays
 * framework-styling-agnostic — the only styling that matters to the library is the `style` object
 * the hook returns, which each example spreads on top of these.
 */

export const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 12px',
  border: '1px solid #e2e8f0',
  borderRadius: 6,
  background: '#fff',
  font: 'inherit',
  textAlign: 'left',
  width: '100%',
  cursor: 'grab',
}

export const listStyle: CSSProperties = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gap: 6,
  maxWidth: 420,
}

export const panelStyle: CSSProperties = {
  border: '1px solid #e2e8f0',
  borderRadius: 8,
  padding: 12,
  background: '#f8fafc',
  font: '12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace',
  color: '#334155',
  margin: 0,
  overflowX: 'auto',
}
