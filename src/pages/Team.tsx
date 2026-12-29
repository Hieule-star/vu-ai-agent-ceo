import { useApp } from '../context'
import { PageHero, Section, SectionHeading } from '../components/ui'

function ArrowDown() {
  return (
    <div className="flex justify-center py-2" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v16M6 14l6 6 6-6" />
      </svg>
    </div>
  )
}

export default function Team() {
  const { t } = useApp()
  const tm = t.team

  return (
    <>
      <PageHero eyebrow={tm.eyebrow} title={tm.title} lead={tm.lead} badge={t.common.demoBadge} />

      <Section>
        {/* Org diagram */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="card" style={{ borderTop: '4px solid var(--gold)' }}>
            <h2 className="font-serif-display text-2xl font-semibold">{tm.humanTitle}</h2>
            <p className="mt-2" style={{ color: 'var(--ink-soft)' }}>
              {tm.humanText}
            </p>
          </div>
          <ArrowDown />
          <div
            className="rounded-[var(--radius)] p-6 sm:p-7"
            style={{
              background: 'linear-gradient(150deg, var(--sapphire), var(--wisdom))',
              color: '#f2f6fa',
              boxShadow: 'var(--shadow)',
            }}
          >
            <h2 className="font-serif-display text-2xl font-semibold" style={{ color: 'var(--gold)' }}>
              {tm.ceoTitle}
            </h2>
            <p className="mt-2" style={{ color: '#cfdfec' }}>
              {tm.ceoText}
            </p>
          </div>
          <ArrowDown />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tm.agents.map((a) => (
            <article key={a.name} className="card">
              <h3 className="font-extrabold leading-snug">{a.name}</h3>
              <p className="mt-1 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                {a.vi}
              </p>
              <p className="mt-3 text-[0.95rem]" style={{ color: 'var(--ink-soft)' }}>
                {a.text}
              </p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center" style={{ color: 'var(--ink-soft)' }}>
          <span className="demo-badge mr-2">{t.common.demoBadge}</span>
          {tm.demoNote}
        </p>
      </Section>

      {/* Process */}
      <div style={{ background: 'var(--bg-soft)' }}>
        <Section>
          <SectionHeading title={tm.processTitle} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {tm.process.map((p, i) => (
              <li key={p.name} className="card relative text-center">
                <span
                  className="mx-auto flex h-11 w-11 items-center justify-center rounded-full text-lg font-extrabold"
                  style={{ background: 'var(--gold)', color: 'var(--gold-ink)' }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 font-extrabold leading-snug">{p.name}</h3>
                <p className="mt-2 text-[0.95rem]" style={{ color: 'var(--ink-soft)' }}>
                  {p.text}
                </p>
              </li>
            ))}
          </ol>
        </Section>
      </div>

      {/* Metrics */}
      <Section>
        <SectionHeading title={tm.metricsTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {tm.metrics.map((m) => (
            <article key={m.name} className="card text-center">
              <h3 className="font-serif-display text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                {m.name}
              </h3>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ink-soft)' }}>
                {m.vi}
              </p>
              <p className="mt-3" style={{ color: 'var(--ink-soft)' }}>
                {m.text}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
