import type { Metadata } from 'next'
import { ExampleShowcase } from '@/components/example-showcase'
import { PageHeader } from '@/components/page-header'
import { TreeExample } from '@/examples/tree-example'

export const metadata: Metadata = {
  title: 'Tree',
  description:
    'A document tree with drop-into vs drop-between, depth from horizontal position, auto-expand-on-hover, a node that refuses children, and cycles made unrepresentable.',
}

const TreePage = () => (
  <div>
    <PageHeader
      eyebrow="Example"
      title="Tree"
      lead={
        <>
          What the library is for. A drop into a tree has two answers at once — <em>into</em> a node
          or <em>between</em> two nodes — and several outcomes share the same pixels, told apart by
          how far right you drag. <code>useTreeDrop</code> resolves all of it into one position.
        </>
      }
    />

    <ExampleShowcase
      heading="Nest, un-nest, and reorder documents"
      intro={
        <>
          Drag a document <strong>onto</strong> another and it gains children — any node can become
          a parent. Drag it over its own child and the library refuses: the active subtree is
          removed from the maths, so a cycle is never offered. Pull left to lift a row out of its
          parent; the floor drops to the root. <em>On-call</em> declines children (🔒), so the depth
          stops one level short beside it. Hover a collapsed branch for a moment mid-drag to expand
          it. The panel under the tree shows the resolved{' '}
          <code>{'{ parentId, index, depth, mode }'}</code> as you drag — the answer the library
          returns, not the gesture you made.
        </>
      }
      sources={[{ file: 'tree-example.tsx' }]}
    >
      <TreeExample />
    </ExampleShowcase>
  </div>
)

export default TreePage
