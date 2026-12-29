import type { ReactNode } from 'react'
import { useApp } from '../context'

/** Small inline SVG icons (no emoji as UI icons). */
export function FlameIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#07182A" />
      <path d="M32 8c4.5 6.2 8 10.4 8 15.2A8 8 0 1 1 24 23.2C24 18.4 27.5 14.2 32 8Z" fill="#E8B84D" />
      <path d="M32 18c2.2 3 3.8 5.1 3.8 7.4a3.8 3.8 0 1 1-7.6 0C28.2 23.1 29.8 21 32 18Z" fill="#FFF3D6" />
      <rect x="27" y="36" width="10" height="16" rx="2.5" fill="#86C5E8" />
      <rect x="22" y="52" width="20" height="3.5" rx="1.75" fill="#E8B84D" />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

export function Section({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 ${className}`}>
      {children}
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string
  title: string
  lead?: string
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="font-serif-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg" style={{ color: 'var(--ink-soft)' }}>{lead}</p>}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  lead,
  badge,
}: {
  eyebrow: string
  title: string
  lead: string
  badge?: string
}) {
  return (
    <div className="hero-cosmic">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--light-blue)' }}>
          {eyebrow}
        </p>
        <h1 className="font-serif-display mx-auto max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg" style={{ color: '#cfdfec' }}>
          {lead}
        </p>
        {badge && (
          <p className="mt-6">
            <span className="demo-badge">{badge}</span>
          </p>
        )}
      </div>
    </div>
  )
}

export function GoalCallout({ title, text }: { title: string; text: string }) {
  const { t } = useApp()
  return (
    <div
      className="rounded-[var(--radius)] p-7 text-center sm:p-10"
      style={{
        background: 'linear-gradient(150deg, var(--sapphire), var(--wisdom))',
        color: '#f2f6fa',
        boxShadow: 'var(--shadow)',
      }}
    >
      <span className="demo-badge">{t.common.goalLabel}</span>
      <p className="font-serif-display mt-5 text-3xl font-semibold sm:text-4xl">{title}</p>
      <p className="mx-auto mt-4 max-w-2xl text-lg" style={{ color: '#cfdfec' }}>
        {text}
      </p>
      <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--gold)' }}>
        {t.common.goalNote}
      </p>
    </div>
  )
}
