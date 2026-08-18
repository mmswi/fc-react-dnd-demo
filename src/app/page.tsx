import Link from 'next/link'
import { InstallCommand } from '@/components/install-command'
import { SortableListExample } from '@/examples/sortable-list-example'

const FEATURES = [
  {
    title: 'First-class trees',
    body: 'Nest, un-nest, and reorder in one gesture. The library returns a resolved drop position — parent, index, depth — not just "you are above this row".',
  },
  {
    title: 'Only the rows that move re-render',
    body: 'Drag state lives in a store outside React. A 24-row list re-renders 4 rows per drag, where dnd-kit re-renders all 24.',
  },
  {
    title: 'Keyboard and pointer, one path',
    body: 'Arrow keys produce a translate exactly as the pointer does, so every legal drop — including "make this the first child" — is reachable by keyboard alone.',
  },
  {
    title: 'Zero runtime dependencies',
    body: 'ESM-only, React 19+, sideEffects: false. The maths modules carry no "use client" and run in a server component.',
  },
] as const

const DEMO_LINKS = [
  {
    href: '/sortable',
    title: 'Sortable list',
    blurb: 'The two-primitive base case, with the object-state pattern.',
  },
  {
    href: '/tree',
    title: 'Tree',
    blurb:
      'Drop-into vs drop-between, depth from horizontal position, cycles made unrepresentable.',
  },
  {
    href: '/comparison',
    title: 'vs dnd-kit',
    blurb: 'The same list twice, with a live per-row re-render counter.',
  },
] as const

const HomePage = () => (
  <div className="flex flex-col gap-16">
    <section className="flex flex-col gap-6">
      <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
        React drag & drop
      </span>
      <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
        Drag and drop with a tree that actually knows where the drop lands.
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        <code className="rounded bg-zinc-200/60 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-zinc-800">
          fc-react-dnd
        </code>{' '}
        is a React drag-and-drop library with first-class tree support. Every example below runs
        live, and the exact source that powers it is shown right underneath.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <InstallCommand />
        <Link
          href="/comparison"
          className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          See it vs dnd-kit →
        </Link>
      </div>
    </section>

    <section className="grid gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-800">
      {FEATURES.map((feature) => (
        <div key={feature.title} className="bg-zinc-50 p-6 dark:bg-zinc-950">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">{feature.title}</h3>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{feature.body}</p>
        </div>
      ))}
    </section>

    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Try it
        </h2>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          Drag a row. The one you hold follows your pointer; the rows it passes settle into place.
          Its full source is on the{' '}
          <Link href="/sortable" className="text-blue-600 hover:underline dark:text-blue-400">
            Sortable
          </Link>{' '}
          page.
        </p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800">
        <SortableListExample />
      </div>
    </section>

    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        The demos
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {DEMO_LINKS.map((demo) => (
          <Link
            key={demo.href}
            href={demo.href}
            className="group flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <span className="font-medium text-zinc-900 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
              {demo.title} →
            </span>
            <span className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {demo.blurb}
            </span>
          </Link>
        ))}
      </div>
    </section>
  </div>
)

export default HomePage
