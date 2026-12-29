import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useApp } from '../context'
import { FlameIcon, MoonIcon, SunIcon } from './ui'

export default function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9rem] font-semibold transition-colors ${
      isActive ? 'text-[var(--gold-ink)]' : 'hover:bg-[var(--accent-soft)]'
    }`

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    isActive ? { background: 'var(--gold)' } : { color: 'var(--ink)' }

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md"
      style={{ background: 'var(--header-bg)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="VU AI AGENT CEO">
          <FlameIcon className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <span className="whitespace-nowrap text-[0.82rem] font-extrabold min-[420px]:text-[0.95rem] tracking-wide sm:text-base">
            VU AI AGENT <span style={{ color: 'var(--accent)' }}>CEO</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {t.nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass} style={linkStyle}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <div
            className="flex overflow-hidden rounded-full text-sm font-bold"
            style={{ border: '1.5px solid var(--line)' }}
            role="group"
            aria-label="Language / Ngôn ngữ"
          >
            {(['vi', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className="px-3 py-1.5 uppercase transition-colors"
                style={
                  lang === code
                    ? { background: 'var(--wisdom)', color: '#ffffff' }
                    : { color: 'var(--ink-soft)', background: 'transparent' }
                }
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.common.switchTheme}
            title={theme === 'light' ? t.common.dark : t.common.light}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[var(--accent-soft)]"
            style={{ border: '1.5px solid var(--line)', color: 'var(--ink)' }}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.common.closeMenu : t.common.menu}
            className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            style={{ border: '1.5px solid var(--line)', color: 'var(--ink)' }}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="px-4 pb-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1 rounded-[var(--radius)] p-2" style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
            {t.nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'text-[var(--gold-ink)]' : ''}`
                }
                style={({ isActive }) =>
                  isActive ? { background: 'var(--gold)' } : { color: 'var(--ink)' }
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
