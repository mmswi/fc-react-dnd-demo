import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'fc-react-dnd — tree-first drag and drop for React',
    template: '%s · fc-react-dnd',
  },
  description:
    'A React drag-and-drop library with first-class tree support, zero runtime dependencies, and a render model that touches only the rows that move. Live examples with their source, next to dnd-kit.',
}

const RootLayout = ({ children }: LayoutProps<'/'>) => (
  <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
    {/* Browser extensions inject attributes on <body> before React hydrates; suppress only this
        element's own-attribute mismatch, never its children's. */}
    <body
      suppressHydrationWarning
      className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">{children}</main>
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-zinc-500 dark:text-zinc-400">
          A demo of{' '}
          <a
            href="https://www.npmjs.com/package/fc-react-dnd"
            className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-900 dark:decoration-zinc-600 dark:hover:text-zinc-100"
          >
            fc-react-dnd
          </a>
          . MIT © Mihai Marinescu.
        </div>
      </footer>
    </body>
  </html>
)

export default RootLayout
