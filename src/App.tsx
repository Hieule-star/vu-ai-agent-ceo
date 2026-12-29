import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppContext, type Theme } from './context'
import { content, type Lang } from './data/content'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Vision from './pages/Vision'
import Governance from './pages/Governance'
import Team from './pages/Team'
import Journey from './pages/Journey'
import Chat from './pages/Chat'
import About from './pages/About'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('vu-lang')
    if (saved === 'en' || saved === 'vi') return saved
  } catch {
    /* storage unavailable */
  }
  return 'vi' // Vietnamese by default
}

function initialTheme(): Theme {
  const fromDom = document.documentElement.dataset.theme
  if (fromDom === 'dark' || fromDom === 'light') return fromDom
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const [theme, setTheme] = useState<Theme>(initialTheme)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    document.documentElement.lang = next
    try {
      localStorage.setItem('vu-lang', next)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light'
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('vu-theme', next)
      } catch {
        /* storage unavailable */
      }
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'vi'
        ? 'VU AI AGENT CEO — Từ AI User đến AI Builder'
        : 'VU AI AGENT CEO — From AI User to AI Builder'
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, theme, toggleTheme, t: content[lang] }),
    [lang, setLang, theme, toggleTheme],
  )

  return (
    <AppContext.Provider value={value}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/governance" element={<Governance />} />
            <Route path="/team" element={<Team />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  )
}
