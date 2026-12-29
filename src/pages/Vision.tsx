import { useApp } from '../context'
import { PageHero, Section, SectionHeading } from '../components/ui'

export default function Vision() {
  const { t } = useApp()
  const v = t.vision

  return (
    <>
      <PageHero eyebrow={v.eyebrow} title={v.title} lead={v.lead} />

      {/* AI User vs AI Builder */}
      <Section>
        <SectionHeading title={v.compareTitle} />
        <div className="overflow-hidden rounded-[var(--radius)]" style={{ border: '1px solid var(--line)', boxShadow: 'var(--shadow)' }}>
          <div className="grid sm:grid-cols-2">
            <h3
              className="px-6 py-4 text-center text-lg font-extrabold"
              style={{ background: 'var(--surface-soft)', color: 'var(--ink-soft)' }}
            >
              {v.userTitle}
            </h3>
            <h3
              className="px-6 py-4 text-center text-lg font-extrabold"
              style={{ background: 'var(--sapphire)', color: 'var(--gold)' }}
            >
              {v.builderTitle}
            </h3>
          </div>
          {v.compare.map((row, i) => (
            <div
              key={row.user}
              className="grid sm:grid-cols-2"
              style={{
                background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg-soft)',
                borderTop: '1px solid var(--line)',
              }}
            >
              <p className="px-6 py-4" style={{ color: 'var(--ink-soft)' }}>
                {row.user}
              </p>
              <p className="px-6 py-4 font-semibold">{row.builder}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5D vision */}
      <div style={{ background: 'var(--bg-soft)' }}>
        <Section className="text-center">
          <SectionHeading title={v.fiveDTitle} />
          <p className="mx-auto -mt-4 max-w-3xl text-lg leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
            {v.fiveDText}
          </p>
        </Section>
      </div>

      {/* Six missions */}
      <Section>
        <SectionHeading title={v.missionsTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {v.missions.map((m, i) => (
            <article key={m.name} className="card">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full font-extrabold"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-extrabold">{m.name}</h3>
              <p className="mt-2" style={{ color: 'var(--ink-soft)' }}>
                {m.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Angel AI Translator */}
      <Section className="pt-0">
        <div
          className="rounded-[var(--radius)] p-7 sm:p-10"
          style={{
            background: 'linear-gradient(150deg, var(--sapphire), var(--wisdom))',
            color: '#f2f6fa',
            boxShadow: 'var(--shadow)',
          }}
        >
          <h2 className="font-serif-display text-2xl font-semibold sm:text-3xl">{v.translatorTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed" style={{ color: '#cfdfec' }}>
            {v.translatorText}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip" style={{ background: 'rgba(232,184,77,0.18)', color: 'var(--gold)' }}>
              EN ↔ VI
            </span>
            <span className="chip" style={{ background: 'rgba(134,197,232,0.18)', color: 'var(--light-blue)' }}>
              The Urantia Book
            </span>
            <span className="chip" style={{ background: 'rgba(134,197,232,0.18)', color: 'var(--light-blue)' }}>
              Zoom
            </span>
          </div>
        </div>
      </Section>
    </>
  )
}
