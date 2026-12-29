import { useApp } from '../context'
import { FlameIcon, PageHero, Section } from '../components/ui'

export default function About() {
  const { t } = useApp()
  const a = t.about

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={t.footer.motto} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex justify-center">
            <FlameIcon className="h-16 w-16" />
          </div>
          <div className="space-y-6">
            {a.paragraphs.map((p) => (
              <p key={p.slice(0, 32)} className="text-lg leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                {p}
              </p>
            ))}
          </div>

          <div className="card mt-12 text-center">
            <h2 className="font-serif-display text-2xl font-semibold">{a.contactTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl" style={{ color: 'var(--ink-soft)' }}>
              {a.contactText}
            </p>
            <a
              href="https://github.com/Hieule-star/vu-ai-agent-ceo"
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-6"
            >
              {a.repoLabel}
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}
