import { useCallback, useEffect, useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../config/navigation'

function navTarget(pathname: string, hash: string, to: string) {
  const [toPath, toHash = ''] = to.split('#')
  if (pathname !== toPath && pathname !== `${toPath}/`) return false
  if (!toHash) return !hash
  return hash === `#${toHash}`
}

function NavLinks({
  id,
  className,
  onNavigate,
}: {
  id?: string
  className?: string
  onNavigate?: () => void
}) {
  const { pathname, hash } = useLocation()

  return (
    <ul id={id} className={className} role="list">
      {NAV_LINKS.map(({ label, to }) => {
        const active = navTarget(pathname, hash, to)
        return (
          <li key={to}>
            <Link
              to={to}
              className={`nav-link ${active ? 'text-slate-900' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={onNavigate}
            >
              {label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen, closeMenu])

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-slate-800/10 bg-slate-900 px-4 py-2 text-center text-white sm:px-6">
        <p className="mx-auto max-w-5xl text-xs leading-snug font-medium sm:text-sm">
          Collectif des femmes de paix pour la participation et la représentation
          dans les instances décisionnelles en R.D.C.
        </p>
      </div>

      <div className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <nav
          className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:px-8"
          aria-label="Navigation principale"
        >
          <Link
            to="/"
            className="relative z-10 shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            onClick={closeMenu}
          >
            <img
              src="/logo.jpg"
              alt="CFPRID / RDC — Collectif des femmes de paix"
              className="h-10 w-auto max-w-[min(100%,15rem)] object-contain object-left sm:h-11 sm:max-w-[17rem] md:h-12 lg:max-w-[20rem]"
              width={320}
              height={72}
              fetchPriority="high"
            />
          </Link>

          <NavLinks
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-6 md:flex [&_a]:pointer-events-auto"
            onNavigate={closeMenu}
          />

          <button
            type="button"
            className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-slate-200 text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">
              {menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            </span>
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </nav>

        <div
          id={menuId}
          className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
            menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
          aria-hidden={!menuOpen}
        >
          <div className="max-h-[70vh] overflow-y-auto border-t border-slate-200/80 bg-white">
            <NavLinks
              className="flex flex-col gap-1 px-4 py-4 sm:px-6"
              onNavigate={closeMenu}
            />
          </div>
        </div>
      </div>
    </header>
  )
}