import { Link } from 'react-router-dom'
import { useApp } from '../context'
import { FlameIcon } from './ui'

export default function Footer() {
  const { t } = useApp()
  return (
    <footer style={{ background: 'var(--cosmic)', color: '#cfdfec' }}>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-3">
            <FlameIcon className="h-10 w-10" />
            <span className="text-lg font-extrabold tracking-wide text-white">
              VU AI AGENT <span style={{ color: 'var(--gold)' }}>CEO</span>
            </span>
          </div>
          <p className="font-serif-display text-lg italic" style={{ color: 'var(--light-blue)' }}>
            {t.footer.motto}
          </p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Footer">
            {t.nav.map((item) => (
              <Link key={item.to} to={item.to} className="font-semibold transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-1 text-[0.95rem]">
            <p>
              {t.footer.initiatedBy} · {t.footer.ecosystem} · {t.footer.founder}
            </p>
            <p>
              <span className="demo-badge mr-2">{t.common.demoBadge}</span>
              {t.footer.trial}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
