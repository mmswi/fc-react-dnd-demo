'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NPM_URL = 'https://www.npmjs.com/package/fc-react-dnd'

const NAV_LINKS = [
  { href: '/', label: 'Overview' },
  { href: '/sortable', label: 'Sortable' },
  { href: '/tree', label: 'Tree' },
  { href: '/comparison', label: 'vs dnd-kit' },
] as const

const isActiveLink = (pathname: string, href: string): boolean =>
  href === '/' ? pathname === '/' : pathname.startsWith(href)

export const SiteHeader = () => {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-3">
        <Link href="/" className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          fc-react-dnd
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          {NAV_LINKS.map((link) => {
            const isActive = isActiveLink(pathname, link.href)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'rounded-md bg-zinc-100 px-3 py-1.5 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50'
                    : 'rounded-md px-3 py-1.5 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <a
          href={NPM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          npm ↗
        </a>
      </div>
    </header>
  )
}
