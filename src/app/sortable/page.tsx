import type { Metadata } from 'next'
import { ExampleShowcase } from '@/components/example-showcase'
import { PageHeader } from '@/components/page-header'
import { SortableListExample } from '@/examples/sortable-list-example'

export const metadata: Metadata = {
  title: 'Sortable list',
  description:
    'A reorderable list built with useSortable and applySortEnd, with the derive-ids-once pattern for object state.',
}

const SortablePage = () => (
  <div>
    <PageHeader
      eyebrow="Example"
      title="Sortable list"
      lead={
        <>
          The base case. <code>useSortable</code> makes each row draggable,{' '}
          <code>applySortEnd</code> resolves the new order, and the whole <code>style</code> object
          from the hook carries the transform, the settle transition, and touch-action.
        </>
      }
    />

    <ExampleShowcase
      heading="Reorder a list whose state holds objects"
      intro={
        <>
          State usually holds objects, not bare ids — so the ids are derived <strong>once</strong>{' '}
          with <code>useMemo</code> and passed to <code>SortableList</code>, which keeps its
          projection memo stable. <code>applySortEnd</code> runs inside the state updater and
          resolves the landing slot by neighbour id, so a concurrent edit can never drop a row at a
          stale index. Rows are keyed by id, because every drag reorders the list.
        </>
      }
      sources={[{ file: 'sortable-list-example.tsx' }]}
    >
      <SortableListExample />
    </ExampleShowcase>
  </div>
)

export default SortablePage
