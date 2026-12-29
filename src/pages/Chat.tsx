import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useApp } from '../context'
import { answerFaq, faqSuggestions } from '../data/faq'
import { FlameIcon, PageHero, Section } from '../components/ui'

interface Message {
  role: 'user' | 'agent'
  text: string
}

export default function Chat() {
  const { t, lang } = useApp()
  const c = t.chat
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number | undefined>(undefined)

  // Reset the demo conversation when the language changes.
  useEffect(() => {
    setMessages([{ role: 'agent', text: c.greeting }])
    setInput('')
    setTyping(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function ask(question: string) {
    const q = question.trim()
    if (!q || typing) return
    setMessages((prev) => [...prev, { role: 'user', text: q }])
    setInput('')
    setTyping(true)
    const answer = answerFaq(q, lang) ?? c.fallback
    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'agent', text: answer }])
      setTyping(false)
    }, 450)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    ask(input)
  }

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} badge={c.badge} />

      <Section className="!py-10 sm:!py-14">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--ink-soft)' }}>
            {c.suggestionsTitle}
          </p>
          <div className="mb-6 flex flex-wrap gap-2">
            {faqSuggestions[lang].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-[var(--accent-soft)]"
                style={{ border: '1.5px solid var(--line)', color: 'var(--ink)', background: 'var(--surface)' }}
              >
                {s}
              </button>
            ))}
          </div>

          <div
            className="overflow-hidden rounded-[var(--radius)]"
            style={{ background: 'var(--surface)', border: '1px solid var(--line)', boxShadow: 'var(--shadow)' }}
          >
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{ background: 'var(--sapphire)', color: '#f2f6fa' }}
            >
              <FlameIcon className="h-9 w-9" />
              <div className="min-w-0">
                <p className="truncate font-extrabold">VU AI AGENT CEO</p>
                <p className="truncate text-sm" style={{ color: 'var(--light-blue)' }}>
                  {c.badge}
                </p>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="h-[26rem] space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
              aria-live="polite"
              aria-label={c.title}
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[85%] sm:max-w-[75%]">
                    <p
                      className="mb-1 text-xs font-bold uppercase tracking-wide"
                      style={{
                        color: 'var(--ink-soft)',
                        textAlign: m.role === 'user' ? 'right' : 'left',
                      }}
                    >
                      {m.role === 'user' ? c.you : c.agent}
                    </p>
                    <div
                      className="rounded-2xl px-4 py-3 leading-relaxed"
                      style={
                        m.role === 'user'
                          ? {
                              background: 'var(--wisdom)',
                              color: '#ffffff',
                              borderBottomRightRadius: '0.375rem',
                            }
                          : {
                              background: 'var(--surface-soft)',
                              color: 'var(--ink)',
                              border: '1px solid var(--line)',
                              borderBottomLeftRadius: '0.375rem',
                            }
                      }
                    >
                      {m.text}
                    </div>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start" aria-hidden="true">
                  <div
                    className="rounded-2xl px-4 py-3 font-bold tracking-widest"
                    style={{ background: 'var(--surface-soft)', color: 'var(--ink-soft)', border: '1px solid var(--line)' }}
                  >
                    …
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 px-4 py-4 sm:px-5"
              style={{ borderTop: '1px solid var(--line)' }}
            >
              <label htmlFor="chat-input" className="sr-only">
                {c.placeholder}
              </label>
              <input
                id="chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={c.placeholder}
                maxLength={500}
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full px-5 py-3 text-base outline-none"
                style={{
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  border: '1.5px solid var(--line)',
                }}
              />
              <button type="submit" className="btn-primary shrink-0 !px-5 !py-3" disabled={!input.trim() || typing}>
                {c.send}
              </button>
            </form>
          </div>

          <p className="mt-4 text-center text-sm" style={{ color: 'var(--ink-soft)' }}>
            {c.privacyNote}
          </p>
        </div>
      </Section>
    </>
  )
}
