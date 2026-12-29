import { useApp } from '../context'
import { PageHero, Section, SectionHeading } from '../components/ui'

export default function Governance() {
  const { t } = useApp()
  const g = t.governance

  return (
    <>
      <PageHero eyebrow={g.eyebrow} title={g.title} lead={g.lead} />

      <Section>
        <SectionHeading title={g.structureTitle} lead={g.structureLead} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {g.structure.map((s) => (
            <article key={s.name} className="card text-center">
              <p className="font-serif-display text-5xl font-bold" style={{ color: 'var(--accent)' }}>
                {s.count}
              </p>
              <h3 className="mt-2 font-extrabold leading-snug">{s.name}</h3>
              <p className="mt-2 text-[0.95rem]" style={{ color: 'var(--ink-soft)' }}>
                {s.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <div style={{ background: 'var(--bg-soft)' }}>
        <Section>
          <SectionHeading title={g.behaviorTitle} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.behaviors.map((b) => (
              <article key={b.name} className="card">
                <h3 className="flex items-start gap-2.5 font-extrabold leading-snug">
                  <svg
                    viewBox="0 0 24 24"
                    className="mt-0.5 h-5 w-5 shrink-0"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {b.name}
                </h3>
                <p className="mt-2.5" style={{ color: 'var(--ink-soft)' }}>
                  {b.text}
                </p>
              </article>
            ))}
          </div>

          <div
            className="mx-auto mt-10 max-w-3xl rounded-[var(--radius)] p-6 text-center sm:p-8"
            style={{ background: 'var(--accent-soft)', border: '1px solid var(--line)' }}
          >
            <h3 className="font-extrabold" style={{ color: 'var(--accent)' }}>
              {g.noteTitle}
            </h3>
            <p className="mt-2" style={{ color: 'var(--ink-soft)' }}>
              {g.note}
            </p>
          </div>
        </Section>
      </div>
    </>
  )
}
