import { useApp } from '../context'
import { GoalCallout, PageHero, Section, SectionHeading } from '../components/ui'

export default function Journey() {
  const { t } = useApp()
  const j = t.journey

  return (
    <>
      <PageHero eyebrow={j.eyebrow} title={j.title} lead={j.lead} />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif-display text-3xl font-semibold leading-tight">{j.caseTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              {j.caseText}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['USA', 'Uganda', 'Ethiopia', 'Cameroon', 'Nigeria'].map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="card">
            <ul className="space-y-4">
              {j.casePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    className="mt-1 h-5 w-5 shrink-0"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span className="font-medium leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <GoalCallout title={j.goalTitle} text={j.goalText} />
        </div>
      </Section>

      <div style={{ background: 'var(--bg-soft)' }}>
        <Section>
          <SectionHeading title={j.toolsTitle} lead={j.toolsLead} />
          <ol className="relative mx-auto max-w-3xl space-y-5">
            {j.tools.map((tool, i) => (
              <li key={tool.name} className="card flex items-start gap-4 !p-5 sm:!p-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-extrabold"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-extrabold">{tool.name}</h3>
                  <p style={{ color: 'var(--ink-soft)' }}>{tool.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-3xl text-center" style={{ color: 'var(--ink-soft)' }}>
            <span className="demo-badge mr-2">{t.common.demoBadge}</span>
            {j.stageNote}
          </p>
        </Section>
      </div>
    </>
  )
}
