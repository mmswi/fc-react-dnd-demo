import type { Metadata } from 'next'
import { ExampleShowcase } from '@/components/example-showcase'
import { PageHeader } from '@/components/page-header'
import { ComparisonExample } from '@/examples/comparison-example'

export const metadata: Metadata = {
  title: 'vs dnd-kit',
  description:
    'The same 24-row sortable list built with fc-react-dnd and with dnd-kit, side by side, each row counting its own re-renders.',
}

const ComparisonPage = () => (
  <div>
    <PageHeader
      eyebrow="Benchmark"
      title="fc-react-dnd vs dnd-kit"
      lead={
        <>
          The same 24-row list, built twice, with an identical re-render counter on every row. The
          number counts how many times React has re-rendered that row since the last reset.
        </>
      }
    />

    <ExampleShowcase
      heading="Reset, then drag once on each side"
      intro={
        <>
          Both dragged rows climb, and both should — they follow your pointer. The difference is
          everything <em>else</em>: on the left only the rows actually pushed out of the way
          re-render; on the right all 24 do, on every pointer move. That is the architecture — a
          drag store outside React, so a change reaches only the rows it moves. Baseline:{' '}
          <code>@dnd-kit/core@6.3.1</code>, <code>@dnd-kit/sortable@10.0.0</code>, pinned so the
          comparison stays reproducible.
        </>
      }
      sources={[{ file: 'comparison-example.tsx' }]}
    >
      <ComparisonExample />
    </ExampleShowcase>
  </div>
)

export default ComparisonPage
