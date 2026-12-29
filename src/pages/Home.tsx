import { Link } from 'react-router-dom'
import { useApp } from '../context'
import { FlameIcon, Section, SectionHeading } from '../components/ui'

export default function Home() {
  const { t } = useApp()
  const h = t.home

  return (
    <>
      {/* Hero */}
      <div className="hero-cosmic">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <div className="mb-6 flex justify-center">
            <FlameIcon className="h-16 w-16 sm:h-20 sm:w-20" />
          </div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--light-blue)' }}>
            {h.eyebrow}
          </p>
          <h1 className="font-serif-display text-4xl font-bold leading-tight tracking-wide sm:text-6xl">
            {h.title}
          </h1>
          <p className="font-serif-display mt-4 text-2xl italic sm:text-3xl" style={{ color: 'var(--gold)' }}>
            {h.subtitle}
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: '#cfdfec' }}>
            {h.lead}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/vision" className="btn-primary w-full sm:w-auto">
              {h.ctaVision}
            </Link>
            <Link to="/chat" className="btn-ghost-light w-full sm:w-auto">
              {h.ctaChat}
            </Link>
          </div>
          <p className="mx-auto mt-7 max-w-xl text-sm" style={{ color: '#9db8cc' }}>
            <span className="demo-badge mr-2">{t.common.demoBadge}</span>
            {h.heroNote}
          </p>
        </div>
      </div>

      {/* Core values */}
      <Section>
        <SectionHeading title={h.valuesTitle} lead={h.valuesLead} />
        <div className="grid gap-5 md:grid-cols-3">
          {h.values.map((v) => (
            <article key={v.name} className="card text-center">
              <p className="font-serif-display text-4xl font-bold" style={{ color: 'var(--accent)' }}>
                {v.name}
              </p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ink-soft)' }}>
                {v.en}
              </p>
              <p className="mt-4" style={{ color: 'var(--ink-soft)' }}>
                {v.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Five building blocks */}
      <div style={{ background: 'var(--bg-soft)' }}>
        <Section>
          <SectionHeading title={h.blocksTitle} lead={h.blocksLead} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {h.blocks.map((b, i) => (
              <li key={b.name} className="card relative">
                <span
                  className="font-serif-display text-4xl font-bold"
                  style={{ color: 'var(--gold)' }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="mt-2 text-lg font-extrabold">{b.name}</h3>
                <p className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  {b.vi}
                </p>
                <p className="mt-3 text-[0.95rem]" style={{ color: 'var(--ink-soft)' }}>
                  {b.text}
                </p>
              </li>
            ))}
          </ol>
        </Section>
      </div>

      {/* Candle story + reflection questions */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 flex">
              <FlameIcon className="h-12 w-12" />
            </div>
            <h2 className="font-serif-display text-3xl font-semibold leading-tight sm:text-4xl">
              {h.candleTitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              {h.candleText}
            </p>
          </div>
          <div className="card">
            <h3 className="font-serif-display text-2xl font-semibold">{h.questionsTitle}</h3>
            <ol className="mt-5 space-y-4">
              {h.questions.map((q, i) => (
                <li key={q} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-extrabold"
                    style={{ background: 'var(--gold)', color: 'var(--gold-ink)' }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="text-lg font-semibold leading-snug">{q}</span>
                </li>
              ))}
            </ol>
            <Link to="/chat" className="btn-secondary mt-7">
              {h.ctaChat}
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
